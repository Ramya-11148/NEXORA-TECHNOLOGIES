import { Link } from 'react-router-dom';
import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { useData } from '../context/DataContext';
import { BrandMark } from './BrandMark';
import { MediaImage } from './MediaImage';
import './Footer.css';

export function Footer() {
  const { settings } = useData();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="navbar-brand">
              {settings.logo ? (
                <span style={{ width: 38, height: 38, borderRadius: 10, overflow: 'hidden', display: 'inline-flex', flexShrink: 0 }}>
                  <MediaImage src={settings.logo} alt={settings.companyName} variant="logo" />
                </span>
              ) : (
                <BrandMark size={38} />
              )}
              <span className="navbar-brand-text">
                <span className="navbar-brand-name">{settings.shortName || 'NEXORA'}</span>
                <span className="navbar-brand-sub">TECHNOLOGIES</span>
              </span>
            </Link>
            <p className="footer-tagline">&ldquo;{settings.tagline}&rdquo;</p>
            <p className="footer-desc">{settings.footerDescription}</p>
            <div className="footer-socials" aria-label="Social media links">
              {settings.socials?.linkedin && (
                <a href={settings.socials.linkedin} target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
                  <Linkedin size={17} />
                </a>
              )}
              {settings.socials?.twitter && (
                <a href={settings.socials.twitter} target="_blank" rel="noreferrer" className="social-btn" aria-label="X / Twitter">
                  <Twitter size={17} />
                </a>
              )}
              {settings.socials?.github && (
                <a href={settings.socials.github} target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
                  <Github size={17} />
                </a>
              )}
              {settings.socials?.instagram && (
                <a href={settings.socials.instagram} target="_blank" rel="noreferrer" className="social-btn" aria-label="Instagram">
                  <Instagram size={17} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/services" className="footer-link">Services</Link></li>
              <li><Link to="/process" className="footer-link">Our Process</Link></li>
              <li><Link to="/technologies" className="footer-link">Technologies</Link></li>
              <li><Link to="/projects" className="footer-link">Projects</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              <li><Link to="/why-choose-us" className="footer-link">Why Choose Us</Link></li>
              <li><Link to="/team" className="footer-link">Our Team</Link></li>
              <li><Link to="/testimonials" className="footer-link">Testimonials</Link></li>
              <li><Link to="/careers" className="footer-link">Careers</Link></li>
              <li><Link to="/faq" className="footer-link">FAQ</Link></li>
              <li><Link to="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Get in Touch</h3>
            <ul className="footer-links">
              <li>
                <a href={`mailto:${settings.email}`} className="footer-link">
                  <Mail size={15} />
                  {settings.email}
                </a>
              </li>
              <li>
                <a href={`tel:${settings.phoneHref}`} className="footer-link">
                  <Phone size={15} />
                  {settings.phone}
                </a>
              </li>
              <li className="footer-desc" style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.88rem' }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: '3px', color: 'var(--accent-secondary)' }} />
                <span>{settings.address}</span>
              </li>
            </ul>
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
              <Link to="/login" className="btn btn-secondary btn-sm">Client Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          {settings.shortName || 'NEXORA'}
        </div>

        <div className="footer-bottom">
          <span>© {year} {settings.copyrightText || `${settings.companyName}. All rights reserved.`}</span>
          <div className="footer-bottom-links">
            <Link to="/faq">Support &amp; FAQ</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Start a Project</Link>
            <Link to="/admin/login">Admin Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
