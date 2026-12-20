import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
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
import { useTilt } from '../hooks/useTilt';
import { MediaImage } from './MediaImage';
import './ServiceCard.css';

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

export function ServiceCard({ service, compact = false }) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt(6);
  const Icon = ICON_MAP[service.icon] || Cpu;

  return (
    <article
      ref={ref}
      className="service-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="service-card-top">
        <div className="service-icon-box" style={{ overflow: 'hidden' }}>
          {service.image ? (
            <MediaImage src={service.image} alt={service.title} fallbackLabel={service.title} />
          ) : (
            <Icon size={24} strokeWidth={1.8} />
          )}
        </div>
        <span className="service-num">{service.number}</span>
      </div>

      <div className="service-card-body">
        <h3 className="service-card-title">{service.title}</h3>
        <p className="service-card-desc">{service.summary}</p>
      </div>

      <ul className="service-list">
        {(compact ? service.items.slice(0, 4) : service.items).map((item) => (
          <li key={item} className="service-list-item">
            <span className="service-list-dot" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="service-card-footer">
        <span className="service-metric">{service.metric}</span>
        <Link to={`/services#${service.id}`} className="service-link">
          Explore
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
