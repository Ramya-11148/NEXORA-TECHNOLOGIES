import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { TechLogo } from '../components/TechIcons';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../hooks/useScrollReveal';
import { TECHNOLOGIES } from '../data/siteData';

export function TechnologiesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...TECHNOLOGIES.map((group) => group.category)];
  const visibleGroups =
    activeCategory === 'All'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((group) => group.category === activeCategory);

  return (
    <>
      <PageHeader
        breadcrumb="Technologies"
        eyebrow="Our Tech Stack"
        title="Powered by Modern Technology."
        subtitle="We select proven, forward-looking tools across frontend, backend, data, cloud infrastructure, AI, and design so every solution remains fast, secure, and adaptable."
        actions={
          <MagneticButton to="/projects" className="btn btn-primary">
            See It In Action
            <ArrowUpRight size={17} />
          </MagneticButton>
        }
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter technologies">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3.25rem' }}>
            {visibleGroups.map((group) => (
              <Reveal key={group.category}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.9rem' }}>
                    <h2 style={{ fontSize: 'var(--text-2xl)' }}>{group.category}</h2>
                    <p style={{ fontSize: '0.92rem' }}>{group.description}</p>
                  </div>

                  <div className="grid-4">
                    {group.items.map((tech) => (
                      <div key={tech.id} className="glass-card tech-card">
                        <div className="tech-icon-wrap">
                          <TechLogo id={tech.id} size={30} />
                        </div>
                        <div>
                          <div className="tech-name">{tech.name}</div>
                          <div className="tech-role">{tech.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
