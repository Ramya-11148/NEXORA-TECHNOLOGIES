// Demo-friendly media storage backed by IndexedDB so LocalStorage never holds
// large base64 image payloads. Only short references ("idb://<id>") are stored
// in LocalStorage JSON. Uploaded blobs persist in this browser until cleared.

const DB_NAME = 'nexora-admin-media';
const STORE_NAME = 'images';
const DB_VERSION = 1;
const MAX_FILE_SIZE_BYTES = 3 * 1024 * 1024; // 3 MB
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
];

const objectUrlCache = new Map();
const memoryFallbackBlobs = new Map();

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB'));
  });
}

export function validateImageFile(file) {
  if (!file) return 'Please choose an image file.';
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return 'Unsupported image format. Please use PNG, JPG, WEBP, GIF, or SVG.';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'Image must be 3 MB or smaller for local browser storage.';
  }
  return null;
}

export function isIdbRef(src) {
  return typeof src === 'string' && src.startsWith('idb://');
}

export function isValidHttpUrl(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const url = new URL(trimmed);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidImageUrl(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('idb://') || trimmed.startsWith('/') || trimmed.startsWith('./')) {
    return true;
  }
  return isValidHttpUrl(trimmed);
}

export async function storeImageFile(file) {
  const error = validateImageFile(file);
  if (error) throw new Error(error);

  const id = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const ref = `idb://${id}`;

  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({
        id,
        blob: file,
        name: file.name,
        type: file.type,
        size: file.size,
        createdAt: new Date().toISOString(),
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error('Failed to store image'));
    });
    const url = URL.createObjectURL(file);
    objectUrlCache.set(ref, url);
    return { ref, persisted: true, previewUrl: url };
  } catch {
    // Fallback to session-only memory URL if IndexedDB is blocked
    const url = URL.createObjectURL(file);
    memoryFallbackBlobs.set(ref, file);
    objectUrlCache.set(ref, url);
    return { ref, persisted: false, previewUrl: url };
  }
}

export async function resolveImageUrl(src) {
  if (!src) return '';
  if (!isIdbRef(src)) return src;
  if (objectUrlCache.has(src)) return objectUrlCache.get(src);

  const id = src.slice('idb://'.length);
  if (memoryFallbackBlobs.has(src)) {
    const url = URL.createObjectURL(memoryFallbackBlobs.get(src));
    objectUrlCache.set(src, url);
    return url;
  }

  try {
    const db = await openDatabase();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    if (!record || !record.blob) return '';
    const url = URL.createObjectURL(record.blob);
    objectUrlCache.set(src, url);
    return url;
  } catch {
    return '';
  }
}

export async function deleteImageRef(src) {
  if (!isIdbRef(src)) return;
  const cached = objectUrlCache.get(src);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(src);
  }
  memoryFallbackBlobs.delete(src);

  const id = src.slice('idb://'.length);
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore cleanup failures
  }
}
