import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHeader({ eyebrow, title, subtitle, breadcrumb, actions }) {
  return (
    <section
      style={{
        position: 'relative',
        paddingTop: 'calc(var(--nav-height) + clamp(3rem, 6vw, 5.25rem))',
        paddingBottom: 'clamp(2.75rem, 5vw, 4.5rem)',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--hero-gradient)',
      }}
    >
      <div className="container">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
            }}
          >
            <Link to="/" style={{ transition: 'color 200ms' }}>
              Home
            </Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--text-primary)' }}>{breadcrumb}</span>
          </nav>
        )}

        <div style={{ maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {eyebrow && (
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {eyebrow}
            </span>
          )}
          <h1
            style={{
              fontSize: 'var(--text-4xl)',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.03,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: 'clamp(1.02rem, 1.35vw, 1.2rem)',
                lineHeight: 1.7,
                maxWidth: '680px',
                color: 'var(--text-secondary)',
              }}
            >
              {subtitle}
            </p>
          )}
          {actions && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
