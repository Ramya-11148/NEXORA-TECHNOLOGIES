import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Testimonials } from '../components/Testimonials';
import { MagneticButton } from '../components/MagneticButton';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../hooks/useScrollReveal';
import { useData } from '../context/DataContext';

export function TestimonialsPage() {
  const { testimonials } = useData();

  return (
    <>
      <PageHeader
        breadcrumb="Testimonials"
        eyebrow="Client Feedback"
        title="Trusted by People. Driven by Results."
        subtitle="Hear directly from founders, digital officers, and operations leaders who partnered with Nexora Technologies to bring ambitious visions to life."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <Testimonials />
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-header">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Partner Stories
            </span>
            <h2 className="section-title">What Every Engagement Delivers.</h2>
          </Reveal>

          <div className="grid-3">
            {testimonials.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) + 1}>
                <article className="glass-card feature-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Quote size={24} style={{ color: 'var(--color-lime)' }} />
                    {item.rating && (
                      <div style={{ display: 'inline-flex', gap: '0.15rem' }}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={13}
                            color={s <= item.rating ? 'var(--color-lime)' : 'var(--border-strong)'}
                            fill={s <= item.rating ? 'var(--color-lime)' : 'none'}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <p style={{ fontSize: '0.94rem', lineHeight: 1.68 }}>
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      {item.photo && (
                        <div style={{ width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                          <MediaImage src={item.photo} alt={item.name} fallbackLabel={item.name} variant="avatar" />
                        </div>
                      )}
                      <div>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {item.role}{item.company ? `, ${item.company}` : ''}
                        </div>
                      </div>
                    </div>
                    <span className="tag tag-lime">{item.metric}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: '3.5rem', textAlign: 'center' }}>
            <MagneticButton to="/contact" className="btn btn-primary btn-lg">
              Become Our Next Success Story
              <ArrowUpRight size={18} />
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
