import { ArrowLeft } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';

export function NotFoundPage() {
  return (
    <section
      style={{
        minHeight: '80svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'calc(var(--nav-height) + 4rem) 1.5rem 5rem',
        background: 'var(--hero-gradient)',
      }}
    >
      <div style={{ maxWidth: '560px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
        <span className="eyebrow">404 · Page Not Found</span>
        <h1 style={{ fontSize: 'clamp(4rem, 12vw, 8rem)', lineHeight: 0.95 }} className="text-gradient">
          404
        </h1>
        <p style={{ fontSize: '1.08rem' }}>
          The destination you requested has shifted into tomorrow. Let&apos;s bring you back to
          Nexora Technologies.
        </p>
        <MagneticButton to="/" className="btn btn-primary btn-lg" style={{ marginTop: '0.5rem' }}>
          <ArrowLeft size={18} />
          Back to Home
        </MagneticButton>
      </div>
    </section>
  );
}
