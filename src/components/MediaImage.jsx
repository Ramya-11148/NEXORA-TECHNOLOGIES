import { useEffect, useState } from 'react';
import { isIdbRef, resolveImageUrl } from '../utils/mediaStorage';

function getInitials(label = 'NX') {
  const cleaned = String(label).replace(/^Dr\.\s*/i, '').trim();
  if (!cleaned) return 'NX';
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function MediaImage({
  src,
  alt = '',
  className = '',
  style,
  loading = 'lazy',
  fallbackLabel = '',
  fallbackClassName = '',
  variant = 'card',
}) {
  const [resolvedSrc, setResolvedSrc] = useState(() => (src && !isIdbRef(src) ? src : ''));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);

    if (!src) {
      setResolvedSrc('');
      return;
    }

    if (!isIdbRef(src)) {
      setResolvedSrc(src);
      return;
    }

    resolveImageUrl(src).then((url) => {
      if (!cancelled) {
        if (url) {
          setResolvedSrc(url);
        } else {
          setFailed(true);
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!src || failed || (!resolvedSrc && !isIdbRef(src))) {
    const initials = getInitials(fallbackLabel || alt);
    return (
      <div
        className={`media-fallback media-fallback-${variant} ${fallbackClassName}`.trim()}
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background:
            'radial-gradient(circle at 30% 25%, rgba(168, 85, 247, 0.28), rgba(15, 23, 42, 0.96) 72%)',
          color: '#e2e8f0',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          letterSpacing: '0.06em',
          fontSize: variant === 'avatar' ? '0.9rem' : variant === 'logo' ? '0.8rem' : '1.4rem',
          userSelect: 'none',
          ...style,
        }}
        role="img"
        aria-label={alt || fallbackLabel || 'Image unavailable'}
      >
        {initials}
      </div>
    );
  }

  if (!resolvedSrc) {
    return (
      <div
        className={fallbackClassName}
        style={{
          width: '100%',
          height: '100%',
          background: 'rgba(148, 163, 184, 0.08)',
          ...style,
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      onError={() => setFailed(true)}
    />
  );
}
