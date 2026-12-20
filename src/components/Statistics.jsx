import { useEffect, useState } from 'react';
import { STATS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Statistics.css';

function AnimatedCounter({ value, suffix, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let frameId;

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [value, active]);

  return (
    <span className="stat-number">
      {count}
      {suffix}
    </span>
  );
}

export function Statistics({ items = STATS }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <div ref={ref} className="stats-grid">
      {items.map((stat) => (
        <div key={stat.label} className="stat-card">
          <AnimatedCounter value={stat.value} suffix={stat.suffix} active={isVisible} />
          <div className="stat-label">{stat.label}</div>
          <div className="stat-detail">{stat.detail}</div>
        </div>
      ))}
    </div>
  );
}
