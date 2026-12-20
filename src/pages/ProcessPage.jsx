import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../hooks/useScrollReveal';
import { PROCESS_STEPS } from '../data/siteData';

export function ProcessPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const explorerRef = useRef(null);
  const current = PROCESS_STEPS[activeIndex];

  const handleSelectStep = (idx) => {
    setActiveIndex(idx);
    explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHeader
        breadcrumb="Our Process"
        eyebrow="Delivery Methodology"
        title="From Vision to Reality."
        subtitle="A transparent, six-stage framework engineered to eliminate guesswork, maintain momentum, and ship extraordinary digital products on schedule."
      />

      {/* Interactive Stage Explorer */}
      <section className="section" ref={explorerRef} style={{ scrollMarginTop: 'var(--nav-height)' }}>
        <div className="container">
          <div className="process-tabs" role="tablist" aria-label="Process steps">
            {PROCESS_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`process-tab ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="process-tab-num">{item.step}</span>
                <span className="process-tab-title">{item.title}</span>
              </button>
            ))}
          </div>

          <div key={current.step} className="process-detail-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="eyebrow">Phase {current.step}</span>
                <span className="tag" style={{ display: 'inline-flex', gap: '0.35rem', alignItems: 'center' }}>
                  <Clock size={13} />
                  {current.duration}
                </span>
              </div>
              <h2 style={{ fontSize: 'var(--text-3xl)' }}>
                {current.step} — {current.title}
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                {current.short}
              </p>
              <p style={{ fontSize: '0.98rem', lineHeight: 1.72 }}>{current.description}</p>
            </div>

            <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                Key Deliverables
              </span>
              {current.outputs.map((out) => (
                <div
                  key={out}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <CheckCircle2 size={17} style={{ color: 'var(--color-lime)', flexShrink: 0 }} />
                  <span style={{ fontWeight: 500 }}>{out}</span>
                </div>
              ))}
              {activeIndex < PROCESS_STEPS.length - 1 ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: '0.4rem' }}
                  onClick={() => setActiveIndex((i) => i + 1)}
                >
                  Next: {PROCESS_STEPS[activeIndex + 1].title}
                  <ArrowRight size={15} />
                </button>
              ) : (
                <MagneticButton to="/contact" className="btn btn-primary btn-sm" style={{ marginTop: '0.4rem' }}>
                  Start Phase 01 With Us
                  <ArrowUpRight size={15} />
                </MagneticButton>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full Interactive Process Timeline */}
      <section className="section section-alt">
        <div className="container container-narrow">
          <Reveal className="section-header section-header-center">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              End-to-End Timeline
            </span>
            <h2 className="section-title">Six Steps. One Seamless Journey.</h2>
          </Reveal>

          <div className="timeline">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={(idx % 3) + 1}>
                <div
                  className="glass-card timeline-item"
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectStep(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectStep(idx);
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <span className="timeline-node" aria-hidden="true" />
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span className="timeline-year">
                      {item.step} — {item.title.toUpperCase()}
                    </span>
                    <span className="tag">{item.duration}</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>{item.short}</h3>
                  <p style={{ fontSize: '0.93rem' }}>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
