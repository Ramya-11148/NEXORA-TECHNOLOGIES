import { ArrowUpRight, Compass, Eye, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Statistics } from '../components/Statistics';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../hooks/useScrollReveal';
import { COMPANY_TIMELINE, CORE_VALUES, EXPERTISE_AREAS } from '../data/siteData';

export function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumb="About Us"
        eyebrow="About Nexora Technologies"
        title="Technology With Purpose. Innovation Without Limits."
        subtitle="Nexora Technologies is a forward-thinking technology company focused on building innovative digital solutions that help businesses grow, adapt, and succeed in a rapidly evolving digital world."
        actions={
          <>
            <MagneticButton to="/services" className="btn btn-primary">
              Explore Our Services
              <ArrowUpRight size={17} />
            </MagneticButton>
            <MagneticButton to="/team" className="btn btn-secondary">
              Meet Our Team
            </MagneticButton>
          </>
        }
      />

      {/* Introduction & Mission / Vision / Goals */}
      <section className="section">
        <div className="container">
          <div className="grid-3">
            <Reveal delay={1}>
              <div className="glass-card feature-card">
                <div className="feature-icon">
                  <Target size={22} />
                </div>
                <span className="feature-num">01 · PURPOSE</span>
                <h2 style={{ fontSize: '1.45rem' }}>Our Mission</h2>
                <p>
                  To empower ambitious businesses with intelligent, beautifully engineered digital
                  products that simplify complexity, elevate customer experiences, and unlock
                  sustainable growth.
                </p>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div className="glass-card feature-card">
                <div className="feature-icon">
                  <Eye size={22} />
                </div>
                <span className="feature-num">02 · HORIZON</span>
                <h2 style={{ fontSize: '1.45rem' }}>Our Vision</h2>
                <p>
                  To stand among the world&apos;s most trusted digital innovation studios—known for
                  fusing futuristic aesthetics, resilient architecture, and human-centered AI.
                </p>
              </div>
            </Reveal>

            <Reveal delay={3}>
              <div className="glass-card feature-card">
                <div className="feature-icon">
                  <Compass size={22} />
                </div>
                <span className="feature-num">03 · DIRECTION</span>
                <h2 style={{ fontSize: '1.45rem' }}>Our Goals</h2>
                <p>
                  Continuously advance engineering excellence, deliver measurable business ROI on
                  every launch, nurture global technical talent, and build technology designed for
                  tomorrow.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-header">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Core Values
            </span>
            <h2 className="section-title">Principles That Guide Every Line of Code.</h2>
          </Reveal>

          <div className="grid-4">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={(idx % 4) + 1}>
                <div className="glass-card feature-card">
                  <span className="feature-num">{val.number}</span>
                  <h3 style={{ fontSize: '1.25rem' }}>{val.title}</h3>
                  <p style={{ fontSize: '0.92rem' }}>{val.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section">
        <div className="container">
          <div className="editorial-split">
            <Reveal variant="left">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Our Expertise
              </span>
              <h2 className="section-title" style={{ marginTop: '1.2rem' }}>
                Cross-Disciplinary Depth. Unified Execution.
              </h2>
              <p className="section-subtitle" style={{ marginTop: '1rem' }}>
                Our squads unite frontend architects, mobile engineers, backend specialists, AI
                researchers, and UI/UX craftspeople so strategy never gets lost in handoff.
              </p>
            </Reveal>

            <Reveal variant="right" delay={1}>
              <div className="glass-card" style={{ padding: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
                <div className="expertise-list">
                  {EXPERTISE_AREAS.map((area) => (
                    <div key={area.label} className="expertise-row">
                      <div className="expertise-head">
                        <span>{area.label}</span>
                        <span className="text-accent">{area.percent}%</span>
                      </div>
                      <div className="expertise-track">
                        <div className="expertise-fill" style={{ width: `${area.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="section-sm">
        <div className="container">
          <Statistics />
        </div>
      </section>

      {/* Company Timeline */}
      <section className="section section-alt">
        <div className="container container-narrow">
          <Reveal className="section-header section-header-center">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Our Journey
            </span>
            <h2 className="section-title">Five Years of Relentless Evolution.</h2>
          </Reveal>

          <div className="timeline">
            {COMPANY_TIMELINE.map((milestone, idx) => (
              <Reveal key={milestone.year} delay={(idx % 3) + 1}>
                <div className="glass-card timeline-item">
                  <span className="timeline-node" aria-hidden="true" />
                  <div className="timeline-year">{milestone.year}</div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
                    {milestone.title}
                  </h3>
                  <p style={{ fontSize: '0.95rem' }}>{milestone.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
