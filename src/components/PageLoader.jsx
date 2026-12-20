import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

export function PageLoader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHidden(true), 680);
    const t2 = setTimeout(() => setRemoved(true), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.25rem',
        background: '#0B100E',
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? 'none' : 'all',
        transition: 'opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div style={{ animation: 'pulseGlow 1.3s ease-in-out infinite' }}>
        <BrandMark size={56} />
      </div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.85rem',
          fontWeight: 600,
          letterSpacing: '0.28em',
          color: '#F5F5EC',
        }}
      >
        NEXORA TECHNOLOGIES
      </div>
      <div
        style={{
          width: '180px',
          height: '2px',
          borderRadius: '999px',
          background: 'rgba(245,245,236,0.12)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: hidden ? '100%' : '72%',
            background: 'linear-gradient(90deg, #8EE6C1, #C6F36A)',
            transition: 'width 650ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </div>
    </div>
  );
}
