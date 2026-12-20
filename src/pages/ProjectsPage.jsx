import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../hooks/useScrollReveal';
import { useData } from '../context/DataContext';

export function ProjectsPage() {
  const { projects } = useData();
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageHeader
        breadcrumb="Projects"
        eyebrow="Case Studies & Showcase"
        title="Ideas Into Impact."
        subtitle="Explore how Nexora Technologies transforms complex challenges into scalable mobile apps, web platforms, AI assistants, and intelligent automation systems."
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`filter-pill ${filter === cat ? 'is-active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filtered.map((project, idx) => (
              <Reveal key={project.id} delay={(idx % 3) + 1}>
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: '5.5rem' }}>
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-inner">
              <div style={{ maxWidth: '580px', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <h2 style={{ fontSize: 'var(--text-2xl)' }}>Have an Ambitious Product in Mind?</h2>
                <p>Let&apos;s turn your next breakthrough into our next flagship case study.</p>
              </div>
              <MagneticButton to="/contact" className="btn btn-primary btn-lg">
                Start a Project
                <ArrowUpRight size={18} />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
