import { ArrowUpRight, Clock, Compass, Cpu, Headphones, ShieldCheck, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Statistics } from '../components/Statistics';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../hooks/useScrollReveal';
import { WHY_CHOOSE } from '../data/siteData';

const ICONS = { Sparkles, Cpu, Compass, ShieldCheck, Headphones, Clock };

export function WhyChooseUsPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Why Choose Us"
        eyebrow="The Nexora Advantage"
        title="Why Businesses Choose Nexora."
        subtitle="We combine the strategic sharpness of a product consultancy, the craft of a luxury design studio, and the execution speed of a dedicated engineering partner."
        actions={
          <MagneticButton to="/contact" className="btn btn-primary">
            Work With Us
            <ArrowUpRight size={17} />
          </MagneticButton>
        }
      />

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {WHY_CHOOSE.map((item, idx) => {
              const Icon = ICONS[item.icon] || Sparkles;
              return (
                <Reveal key={item.title} delay={(idx % 3) + 1}>
                  <article className="glass-card feature-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div className="feature-icon">
                        <Icon size={24} />
                      </div>
                      <span className="feature-num">{item.number}</span>
                    </div>
                    <h2 style={{ fontSize: '1.38rem' }}>{item.title}</h2>
                    <p style={{ fontSize: '0.96rem', lineHeight: 1.68 }}>{item.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal className="section-header section-header-center">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Proven Track Record
            </span>
            <h2 className="section-title">Performance Measured in Outcomes.</h2>
          </Reveal>
          <Statistics />
        </div>
      </section>
    </>
  );
}
