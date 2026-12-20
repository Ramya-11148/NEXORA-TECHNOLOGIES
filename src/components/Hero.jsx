import { ArrowRight, ArrowUpRight, Cpu, Sparkles } from 'lucide-react';
import { useData } from '../context/DataContext';
import { MagneticButton } from './MagneticButton';
import './Hero.css';

export function Hero() {
  const { settings } = useData();
  return (
    <section className="hero" aria-label="Hero section">
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {settings.tagline}
          </span>

          <h1 className="hero-title">
            Engineering
            <br />
            <span className="text-gradient">Tomorrow.</span> Today.
          </h1>

          <p className="hero-subtitle">
            We transform bold ideas into powerful digital experiences through innovative
            technology, intelligent automation, and exceptional design.
          </p>

          <div className="hero-actions">
            <MagneticButton to="/services" className="btn btn-primary btn-lg">
              Explore Our Services
              <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton to="/contact" className="btn btn-secondary btn-lg">
              Start a Project
              <ArrowUpRight size={18} />
            </MagneticButton>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <span className="hero-meta-value">4 Core Pillars</span>
              <span className="hero-meta-label">Mobile · Web · AI · UI/UX</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-value">50+ Launches</span>
              <span className="hero-meta-label">Engineered to scale globally</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-value">5+ Years</span>
              <span className="hero-meta-label">Continuous digital innovation</span>
            </div>
          </div>
        </div>

        <div className="hero-visual-stage">
          <div className="hero-visual-ring" aria-hidden="true" />

          <div className="hero-visual-frame">
            <img
              src="/images/nexora-robot.webp"
              alt="Nexora AI Technology Robot"
              className="hero-visual-img"
            />
          </div>

          <div className="hero-float-card hero-float-card-top">
            <div className="hero-float-icon">
              <Cpu size={18} />
            </div>
            <div>
              <div className="hero-float-title">AI &amp; Automation</div>
              <div className="hero-float-sub">Intelligent workflow engines</div>
            </div>
          </div>

          <div className="hero-float-card hero-float-card-bottom">
            <div className="hero-float-icon">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="hero-float-title">Precision Craft</div>
              <div className="hero-float-sub">Mobile, Web &amp; Editorial UX</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
