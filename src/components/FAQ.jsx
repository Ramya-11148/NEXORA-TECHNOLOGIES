import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/siteData';
import './FAQ.css';

export function FAQ({ items = FAQS, showFilters = false }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(items.map((item) => item.category)))];
  const filtered =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {showFilters && (
        <div className="filter-bar" role="tablist" aria-label="FAQ categories">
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
      )}

      <div className="faq-list">
        {filtered.map((item, idx) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="faq-question-wrap">
                  <span className="faq-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="faq-question">{item.question}</span>
                </span>
                <span className="faq-icon" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </button>
              <div className="faq-body">
                <div className="faq-body-inner">
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
