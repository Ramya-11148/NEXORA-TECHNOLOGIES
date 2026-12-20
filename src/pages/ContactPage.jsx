import { Clock, Github, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../hooks/useScrollReveal';
import { useData } from '../context/DataContext';

export function ContactPage() {
  const { settings } = useData();

  return (
    <>
      <PageHeader
        breadcrumb="Contact"
        eyebrow="Get In Touch"
        title="Let's Create Something Extraordinary."
        subtitle="Whether you are launching a new product, modernizing an existing platform, or exploring AI automation, we would love to hear your vision."
      />

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <Reveal variant="left">
              <div className="contact-info-stack">
                <div className="glass-card contact-info-card">
                  <div className="feature-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>
                      Email
                    </div>
                    <a href={`mailto:${settings.email}`} style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 600 }}>
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="glass-card contact-info-card">
                  <div className="feature-icon">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>
                      Phone
                    </div>
                    <a href={`tel:${settings.phoneHref}`} style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 600 }}>
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="glass-card contact-info-card">
                  <div className="feature-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>
                      Office Address
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 500, lineHeight: 1.45 }}>
                      {settings.address}
                    </div>
                  </div>
                </div>

                <div className="glass-card contact-info-card">
                  <div className="feature-icon">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>
                      Working Hours
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 500 }}>
                      {settings.hours}
                    </div>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '1.5rem' }}>
                  <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)', marginBottom: '0.9rem' }}>
                    Connect With Us
                  </div>
                  <div className="footer-socials">
                    {settings.socials?.linkedin && (
                      <a href={settings.socials.linkedin} target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
                        <Linkedin size={18} />
                      </a>
                    )}
                    {settings.socials?.twitter && (
                      <a href={settings.socials.twitter} target="_blank" rel="noreferrer" className="social-btn" aria-label="Twitter">
                        <Twitter size={18} />
                      </a>
                    )}
                    {settings.socials?.github && (
                      <a href={settings.socials.github} target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
                        <Github size={18} />
                      </a>
                    )}
                    {settings.socials?.instagram && (
                      <a href={settings.socials.instagram} target="_blank" rel="noreferrer" className="social-btn" aria-label="Instagram">
                        <Instagram size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
