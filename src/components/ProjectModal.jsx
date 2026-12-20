import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { MediaImage } from './MediaImage';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={20} />
        </button>

        <div className="modal-hero">
          <MediaImage src={project.image} alt={project.title} fallbackLabel={project.title} />
        </div>

        <div className="modal-content">
          <div className="modal-meta-row">
            <span className="tag tag-lime">{project.category}</span>
            <span className="tag">{project.year}</span>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Client: <strong style={{ color: 'var(--text-primary)' }}>{project.client}</strong>
            </span>
          </div>

          <h2 id="project-modal-title" className="modal-title">
            {project.title}
          </h2>
          <p style={{ fontSize: '1.02rem', lineHeight: 1.72 }}>{project.description}</p>

          <div className="modal-grid">
            <div className="modal-box">
              <h4>The Challenge</h4>
              <p style={{ fontSize: '0.92rem' }}>{project.challenge}</p>
            </div>
            <div className="modal-box">
              <h4>Nexora Solution</h4>
              <p style={{ fontSize: '0.92rem' }}>{project.solution}</p>
            </div>
          </div>

          <div>
            <h4
              style={{
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: 'var(--text-muted)',
                marginBottom: '0.75rem',
              }}
            >
              Measured Outcomes
            </h4>
            <div className="modal-impact-list">
              {project.impact.map((item) => (
                <div key={item} className="modal-impact-item">
                  <CheckCircle2 size={17} style={{ color: 'var(--color-lime)', flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', paddingTop: '0.5rem' }}>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Visit Project
                <ExternalLink size={16} />
              </a>
            )}
            <Link to="/contact" className="btn btn-primary" onClick={onClose}>
              Build Something Similar
              <ArrowUpRight size={17} />
            </Link>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
