import { ArrowUpRight } from 'lucide-react';
import { MediaImage } from './MediaImage';
import './ProjectCard.css';

export function ProjectCard({ project, onSelect }) {
  return (
    <article className="project-card">
      <div className="project-media">
        <span className="project-meta-badge">{project.category}</span>
        <span className="project-year-badge">{project.year}</span>
        <MediaImage
          src={project.image}
          alt={project.title}
          className="project-image"
          fallbackLabel={project.title}
          loading="lazy"
        />
        <div className="project-overlay">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onSelect(project)}
          >
            View Case Study
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-footer">
          <span className="project-client">{project.client}</span>
          <button
            type="button"
            className="project-view-btn"
            onClick={() => onSelect(project)}
          >
            View Project
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
