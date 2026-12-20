import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ServiceCard } from '../components/ServiceCard';
import { MagneticButton } from '../components/MagneticButton';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../hooks/useScrollReveal';
import { useData } from '../context/DataContext';

const ICON_MAP = {
  Smartphone,
  Globe,
  Cpu,
  Layers,
  Cloud,
  Code2,
  Database,
  ShieldCheck,
  Sparkles,
};

export function ServicesPage() {
  const { services } = useData();
  const activeServices = services.filter((s) => s.enabled !== false);
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.replace('#', ''));
    if (!target) return;
    const timer = setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 120);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <PageHeader
        breadcrumb="Services"
        eyebrow="Our Capabilities"
        title="Digital Solutions. Designed for What's Next."
        subtitle="From native mobile apps and scalable web ecosystems to AI automation and luxury UI/UX design, we engineer complete digital solutions tailored to ambitious organizations."
        actions={
          <MagneticButton to="/contact" className="btn btn-primary">
            Discuss Your Project
            <ArrowUpRight size={17} />
          </MagneticButton>
        }
      />

      {/* Quick Interactive Overview Cards */}
      <section className="section">
        <div className="container">
          {activeServices.length === 0 ? (
            <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No services are currently published. Enable services from the Admin Panel to display them here.
            </div>
          ) : (
            <div className="grid-4">
              {activeServices.map((service, idx) => (
                <Reveal key={service.id} delay={(idx % 4) + 1}>
                  <ServiceCard service={service} compact />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Detailed Interactive Service Sections */}
      <section className="section section-alt">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(2rem, 4vw, 3rem)' }}>
          {activeServices.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Cpu;
            return (
              <Reveal key={service.id}>
                <div
                  id={service.id}
                  className={`service-detail-block ${idx % 2 === 1 ? 'is-reversed' : ''}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="service-icon-box" style={{ overflow: 'hidden' }}>
                        {service.image ? (
                          <MediaImage src={service.image} alt={service.title} fallbackLabel={service.title} />
                        ) : (
                          <Icon size={26} />
                        )}
                      </div>
                      <span className="eyebrow">{service.number} · {service.highlight || service.category}</span>
                    </div>

                    <h2 style={{ fontSize: 'var(--text-2xl)' }}>{service.title}</h2>
                    <p style={{ fontSize: '1.02rem', lineHeight: 1.72 }}>{service.summary}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                      {(service.deliverables || []).map((d) => (
                        <span key={d} className="tag">
                          {d}
                        </span>
                      ))}
                    </div>

                    <div style={{ paddingTop: '0.75rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                      <MagneticButton to="/contact" className="btn btn-primary btn-sm">
                        Request This Service
                        <ArrowUpRight size={15} />
                      </MagneticButton>
                      <span className="tag tag-lime">{service.metric}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                      }}
                    >
                      Specialized Capabilities
                    </div>
                    <div className="service-detail-list">
                      {(service.items || []).map((item) => (
                        <div key={item} className="service-detail-row">
                          <span>{item}</span>
                          <CheckCircle2 size={18} style={{ color: 'var(--color-lime)', flexShrink: 0 }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
