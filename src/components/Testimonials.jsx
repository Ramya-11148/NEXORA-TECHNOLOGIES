import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useData } from '../context/DataContext';
import { MediaImage } from './MediaImage';
import './Testimonials.css';

function getInitials(name) {
  return String(name || 'NX')
    .replace(/^Dr\.\s*/i, '')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function Testimonials({ items: itemsProp }) {
  const { testimonials } = useData();
  const items = itemsProp || testimonials;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (index >= items.length && items.length > 0) {
      setIndex(0);
    }
  }, [items.length, index]);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, items.length]);

  if (!items.length) {
    return null;
  }

  const current = items[index] || items[0];

  return (
    <div
      className="testimonials-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="testimonial-stage">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <Quote size={38} className="testimonial-quote-mark" style={{ marginBottom: 0 }} />
          {current.rating && (
            <div style={{ display: 'inline-flex', gap: '0.2rem' }} aria-label={`${current.rating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={16}
                  color={s <= current.rating ? 'var(--color-lime)' : 'var(--border-strong)'}
                  fill={s <= current.rating ? 'var(--color-lime)' : 'none'}
                />
              ))}
            </div>
          )}
        </div>
        <p key={current.id} className="testimonial-text">
          &ldquo;{current.quote}&rdquo;
        </p>

        <div className="testimonial-footer">
          <div className="testimonial-author">
            <div className="testimonial-avatar" style={{ overflow: 'hidden' }}>
              {current.photo ? (
                <MediaImage
                  src={current.photo}
                  alt={current.name}
                  fallbackLabel={current.name}
                  variant="avatar"
                />
              ) : (
                getInitials(current.name)
              )}
            </div>
            <div>
              <div className="testimonial-name">{current.name}</div>
              <div className="testimonial-role">
                {current.role}{current.company ? ` · ${current.company}` : ''}
              </div>
            </div>
          </div>

          <span className="tag tag-lime">{current.metric}</span>
        </div>
      </div>

      {items.length > 1 && (
        <div className="testimonial-controls">
          <div className="testimonial-dots" role="tablist" aria-label="Select testimonial">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`View testimonial from ${item.name}`}
                className={`testimonial-dot ${i === index ? 'is-active' : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          <div className="testimonial-arrows">
            <button
              type="button"
              className="testimonial-arrow"
              onClick={prev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="testimonial-arrow"
              onClick={next}
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
