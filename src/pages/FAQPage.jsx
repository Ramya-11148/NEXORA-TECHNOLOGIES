import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FAQ } from '../components/FAQ';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../hooks/useScrollReveal';

export function FAQPage() {
  return (
    <>
      <PageHeader
        breadcrumb="FAQ"
        eyebrow="Frequently Asked Questions"
        title="Answers Before You Ask."
        subtitle="Everything you need to know about our services, technologies, delivery approach, ongoing maintenance, and starting a project with Nexora."
      />

      <section className="section">
        <div className="container container-narrow">
          <Reveal>
            <FAQ showFilters />
          </Reveal>

          <Reveal delay={1}>
            <div className="cta-banner" style={{ marginTop: '3.75rem' }}>
              <div className="cta-banner-inner">
                <div style={{ maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <h2 style={{ fontSize: 'var(--text-2xl)' }}>Still Have a Question?</h2>
                  <p>Reach out directly and our team will respond with clear answers.</p>
                </div>
                <MagneticButton to="/contact" className="btn btn-primary">
                  Contact Nexora
                  <ArrowUpRight size={17} />
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
