import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock, Compass, Cpu, Headphones, ShieldCheck, Sparkles } from 'lucide-react';
import { Hero } from '../components/Hero';
import { Statistics } from '../components/Statistics';
import { ServiceCard } from '../components/ServiceCard';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { Testimonials } from '../components/Testimonials';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../hooks/useScrollReveal';
import { useData } from '../context/DataContext';
import { MARQUEE_ITEMS, WHY_CHOOSE } from '../data/siteData';

const WHY_ICONS = {
  Sparkles,
  Cpu,
  Compass,
  ShieldCheck,
  Headphones,
  Clock,
};

export function HomePage() {
  const { services, projects } = useData();
  const [selectedProject, setSelectedProject] = useState(null);
  const activeServices = services.filter((s) => s.enabled !== false);
  const marqueeLoop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <>
      <Hero />

      {/* Dynamic Marquee Band */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {marqueeLoop.map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee-item">
              <span className="marquee-star" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Company Introduction */}
      <section className="section">
        <div className="container">
          <div className="editorial-split">
            <Reveal variant="left">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                About Nexora
              </span>
              <h2 className="section-title" style={{ marginTop: '1.25rem' }}>
                Technology Built Around Ambition.
              </h2>
            </Reveal>

            <Reveal variant="right" delay={1} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <p className="editorial-statement">
                We partner with forward-thinking founders and global teams to design, engineer,
                and scale <span className="text-accent">category-defining digital products</span>.
              </p>
              <p className="section-subtitle">
                From native and cross-platform mobile apps to intelligent automation pipelines,
                high-performance web applications, and luxury UI/UX systems, Nexora Technologies
                bridges engineering rigor with editorial craft.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', paddingTop: '0.5rem' }}>
                <MagneticButton to="/about" className="btn btn-secondary">
                  Our Story &amp; Vision
                  <ArrowRight size={17} />
                </MagneticButton>
                <Link to="/process" className="btn btn-ghost">
                  See How We Build
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section-sm">
        <div className="container">
          <Statistics />
        </div>
      </section>

      {/* Featured Services */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-row">
            <Reveal className="section-header">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Featured Services
              </span>
              <h2 className="section-title">Digital Solutions. Designed for What&apos;s Next.</h2>
              <p className="section-subtitle">
                Four specialized practices working together as one seamless product engineering studio.
              </p>
            </Reveal>
            <MagneticButton to="/services" className="btn btn-secondary">
              All Services
              <ArrowUpRight size={16} />
            </MagneticButton>
          </div>

          {activeServices.length === 0 ? (
            <div className="glass-card" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Services are currently being updated. Check back soon or contact us directly.
            </div>
          ) : (
            <div className="grid-2">
              {activeServices.map((service, idx) => (
                <Reveal key={service.id} delay={(idx % 2) + 1}>
                  <ServiceCard service={service} compact />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Selected Projects */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <Reveal className="section-header">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Selected Work
              </span>
              <h2 className="section-title">Ideas Into Impact.</h2>
              <p className="section-subtitle">
                Platforms, mobile experiences, and AI systems engineered for measurable business results.
              </p>
            </Reveal>
            <MagneticButton to="/projects" className="btn btn-secondary">
              View All Projects
              <ArrowUpRight size={16} />
            </MagneticButton>
          </div>

          <div className="grid-3">
            {projects.slice(0, 3).map((project, idx) => (
              <Reveal key={project.id} delay={idx + 1}>
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Nexora */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-row">
            <Reveal className="section-header">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Why Choose Nexora
              </span>
              <h2 className="section-title">Why Businesses Choose Nexora.</h2>
            </Reveal>
            <Link to="/why-choose-us" className="btn btn-ghost">
              Explore Our Edge
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {WHY_CHOOSE.map((item, idx) => {
              const Icon = WHY_ICONS[item.icon] || Sparkles;
              return (
                <Reveal key={item.title} delay={(idx % 3) + 1}>
                  <div className="glass-card feature-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div className="feature-icon">
                        <Icon size={22} />
                      </div>
                      <span className="feature-num">{item.number}</span>
                    </div>
                    <h3 style={{ fontSize: '1.25rem' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.94rem' }}>{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <Reveal className="section-header">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Client Voices
              </span>
              <h2 className="section-title">Trusted by People. Driven by Results.</h2>
            </Reveal>
            <Link to="/testimonials" className="btn btn-ghost">
              All Testimonials
              <ArrowRight size={16} />
            </Link>
          </div>

          <Reveal>
            <Testimonials />
          </Reveal>
        </div>
      </section>

      {/* Contact CTA Banner */}
      <section className="section-sm" style={{ paddingBottom: 'clamp(4.5rem, 8vw, 7rem)' }}>
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div className="cta-banner-inner">
                <div style={{ maxWidth: '640px', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                  <span className="eyebrow">
                    <span className="eyebrow-dot" />
                    Start Your Next Chapter
                  </span>
                  <h2 style={{ fontSize: 'var(--text-3xl)' }}>
                    Ready to Build Something Extraordinary?
                  </h2>
                  <p style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
                    Partner with Nexora Technologies to turn ambitious concepts into resilient,
                    high-performing digital products.
                  </p>
                </div>
                <div className="cta-banner-actions">
                  <MagneticButton to="/contact" className="btn btn-primary btn-lg">
                    Start a Project
                    <ArrowUpRight size={18} />
                  </MagneticButton>
                  <MagneticButton to="/careers" className="btn btn-secondary btn-lg">
                    Join Our Team
                  </MagneticButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
