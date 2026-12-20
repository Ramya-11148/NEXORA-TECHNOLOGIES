import { useRef, useState } from 'react';
import { Link2, Trash2, UploadCloud } from 'lucide-react';
import { MediaImage } from '../MediaImage';
import {
  isIdbRef,
  isValidImageUrl,
  storeImageFile,
  validateImageFile,
} from '../../utils/mediaStorage';

export function ImageUploader({
  label = 'Image',
  value = '',
  onChange,
  presets = [],
  aspect = 'square',
  helperText = 'PNG, JPG, WEBP, GIF, or SVG (max 3 MB). Stored in IndexedDB (not base64 in LocalStorage).',
}) {
  const inputRef = useRef(null);
  const [urlInput, setUrlInput] = useState(value && !isIdbRef(value) ? value : '');
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      setError(validationError);
      e.target.value = '';
      return;
    }

    setError('');
    setUploading(true);
    try {
      // Do NOT delete the previous image ref here; the parent cleans up the old
      // ref only after the user confirms Save so Cancel never breaks saved images.
      const { ref } = await storeImageFile(file);
      setUrlInput('');
      onChange(ref);
    } catch (err) {
      setError(err.message || 'Unable to process image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const applyUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setError('');
      onChange('');
      return;
    }
    if (!isValidImageUrl(trimmed)) {
      setError('Enter a valid http(s) URL or local /images/... path.');
      return;
    }
    setError('');
    onChange(trimmed);
  };

  const clearImage = () => {
    setUrlInput('');
    setError('');
    onChange('');
  };

  return (
    <div className="admin-field">
      <label className="admin-label">{label}</label>
      <div className="admin-uploader">
        <div className={`admin-uploader-preview ${aspect === 'wide' ? 'is-wide' : ''}`}>
          {value ? (
            <MediaImage src={value} alt={label} fallbackLabel={label} />
          ) : (
            <div className="admin-uploader-empty">
              <UploadCloud size={22} />
              <span>No image</span>
            </div>
          )}
        </div>

        <div className="admin-uploader-controls">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
              onChange={handleFile}
              style={{ display: 'none' }}
            />
            <button
              type="button"
              className="admin-btn admin-btn-secondary admin-btn-sm"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
            >
              <UploadCloud size={15} />
              {uploading ? 'Saving...' : 'Upload Image'}
            </button>
            {value && (
              <button
                type="button"
                className="admin-btn admin-btn-ghost admin-btn-sm"
                onClick={clearImage}
              >
                <Trash2 size={14} />
                Remove
              </button>
            )}
          </div>

          <div className="admin-url-row">
            <div className="admin-input-with-icon" style={{ flex: 1 }}>
              <Link2 size={15} className="admin-input-icon" />
              <input
                type="text"
                className="admin-input admin-input-sm"
                placeholder="Or paste https://... or /images/..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    applyUrl();
                  }
                }}
              />
            </div>
            <button
              type="button"
              className="admin-btn admin-btn-secondary admin-btn-sm"
              onClick={applyUrl}
            >
              Use URL
            </button>
          </div>

          {presets.length > 0 && (
            <div className="admin-preset-row">
              <span className="admin-preset-label">Presets:</span>
              {presets.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  className={`admin-preset-chip ${value === preset.value ? 'is-active' : ''}`}
                  onClick={() => {
                    setUrlInput(preset.value);
                    setError('');
                    onChange(preset.value);
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}

          {error ? (
            <span className="admin-field-error">{error}</span>
          ) : (
            <span className="admin-helper">{helperText}</span>
          )}
        </div>
      </div>
    </div>
  );
}
