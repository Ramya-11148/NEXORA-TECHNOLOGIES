import { useEffect, useMemo, useState } from 'react';
import {
  MessageSquareQuote,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { AdminLayout, useAdminToast } from '../../components/admin/AdminLayout';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { ImageUploader } from '../../components/admin/ImageUploader';
import { MediaImage } from '../../components/MediaImage';
import { useData } from '../../context/DataContext';
import { deleteImageRef } from '../../utils/mediaStorage';

const EMPTY_FORM = {
  name: '',
  role: '',
  company: '',
  photo: '',
  quote: '',
  rating: 5,
  metric: '',
};

function TestimonialFormModal({ open, initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const isEditing = Boolean(initial?.id);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Client name is required.';
    if (!form.role.trim()) next.role = 'Client designation is required.';
    if (!form.quote.trim() || form.quote.trim().length < 15) {
      next.quote = 'Review description must be at least 15 characters.';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    const res = onSave(form);
    if (!res.ok) {
      setErrors({ quote: res.error });
      return;
    }
    onClose();
  };

  return (
    <div className="admin-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h3>{isEditing ? 'Edit Testimonial' : 'Add Testimonial'}</h3>
          <button type="button" className="admin-icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="admin-modal-body">
            <ImageUploader
              label="Client Profile Photo (Optional)"
              value={form.photo}
              onChange={(photo) => setForm((p) => ({ ...p, photo }))}
              presets={[
                { label: 'Avatar 1', value: '/images/team-pm.svg' },
                { label: 'Avatar 2', value: '/images/team-uiux.svg' },
              ]}
            />

            <div className="admin-form-grid">
              <div className="admin-field">
                <label htmlFor="ts-name" className="admin-label">Client Name *</label>
                <input
                  id="ts-name"
                  className={`admin-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="Ananya Krishnan"
                  value={form.name}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, name: e.target.value }));
                    if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                  }}
                />
                {errors.name && <span className="admin-field-error">{errors.name}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="ts-role" className="admin-label">Designation *</label>
                <input
                  id="ts-role"
                  className={`admin-input ${errors.role ? 'has-error' : ''}`}
                  placeholder="Founder & CEO"
                  value={form.role}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, role: e.target.value }));
                    if (errors.role) setErrors((p) => ({ ...p, role: '' }));
                  }}
                />
                {errors.role && <span className="admin-field-error">{errors.role}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="ts-company" className="admin-label">Company</label>
                <input
                  id="ts-company"
                  className="admin-input"
                  placeholder="Horizon Labs"
                  value={form.company}
                  onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                />
              </div>

              <div className="admin-field">
                <label htmlFor="ts-metric" className="admin-label">Impact Badge</label>
                <input
                  id="ts-metric"
                  className="admin-input"
                  placeholder="2× faster launch"
                  value={form.metric}
                  onChange={(e) => setForm((p) => ({ ...p, metric: e.target.value }))}
                />
              </div>

              <div className="admin-field admin-field-full">
                <span className="admin-label">Rating</span>
                <div className="admin-stars" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`admin-star-btn ${star <= form.rating ? 'is-active' : ''}`}
                      onClick={() => setForm((p) => ({ ...p, rating: star }))}
                      aria-label={`${star} star${star === 1 ? '' : 's'}`}
                    >
                      <Star size={22} fill={star <= form.rating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                  <span className="admin-helper" style={{ marginLeft: '0.5rem' }}>
                    {form.rating} / 5
                  </span>
                </div>
              </div>

              <div className="admin-field admin-field-full">
                <label htmlFor="ts-quote" className="admin-label">Review Description *</label>
                <textarea
                  id="ts-quote"
                  className={`admin-textarea ${errors.quote ? 'has-error' : ''}`}
                  placeholder="What did the client say about working with Nexora?"
                  value={form.quote}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, quote: e.target.value }));
                    if (errors.quote) setErrors((p) => ({ ...p, quote: '' }));
                  }}
                />
                {errors.quote && <span className="admin-field-error">{errors.quote}</span>}
              </div>
            </div>
          </div>

          <div className="admin-modal-footer">
            <button type="button" className="admin-btn admin-btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {isEditing ? 'Save Changes' : 'Add Testimonial'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TestimonialsContent() {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useData();
  const { notify } = useAdminToast();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return testimonials;
    return testimonials.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.company || '').toLowerCase().includes(q) ||
        (t.quote || '').toLowerCase().includes(q)
    );
  }, [testimonials, search]);

  const handleSave = (form) => {
    if (editing?.id) {
      const res = updateTestimonial(editing.id, form);
      if (res.ok) {
        if (editing.photo && editing.photo !== form.photo) {
          deleteImageRef(editing.photo);
        }
        notify(`Updated testimonial from "${form.name}"`);
      }
      return res;
    }
    const res = addTestimonial(form);
    if (res.ok) notify(`Added testimonial from "${form.name}"`);
    return res;
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.photo) deleteImageRef(confirmDelete.photo);
    deleteTestimonial(confirmDelete.id);
    notify(`Deleted testimonial from "${confirmDelete.name}"`);
    setConfirmDelete(null);
  };

  return (
    <>
      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="admin-search-icon" />
            <input
              type="text"
              className="admin-search-input"
              placeholder="Search testimonials by client or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="admin-btn admin-btn-primary admin-btn-sm"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            <Plus size={15} />
            Add Testimonial
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="admin-card">
          <div className="admin-empty-state">
            <MessageSquareQuote size={30} />
            <p>No testimonials found.</p>
          </div>
        </div>
      ) : (
        <div className="admin-cards-grid">
          {filtered.map((item) => (
            <article key={item.id} className="admin-item-card">
              <div className="admin-item-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="admin-stars">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={14}
                        color={s <= (item.rating || 5) ? '#fbbf24' : 'rgba(148,163,184,0.35)'}
                        fill={s <= (item.rating || 5) ? '#fbbf24' : 'none'}
                      />
                    ))}
                  </div>
                  {item.metric && <span className="admin-badge is-cyan">{item.metric}</span>}
                </div>

                <p className="admin-muted-text" style={{ fontSize: '0.86rem', lineHeight: 1.6 }}>
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.8rem',
                    borderTop: '1px solid rgba(148,163,214,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <div className="admin-cell-primary" style={{ minWidth: 0 }}>
                    <div className="admin-thumb is-round" style={{ width: 38, height: 38 }}>
                      <MediaImage
                        src={item.photo}
                        alt={item.name}
                        fallbackLabel={item.name}
                        variant="avatar"
                      />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="admin-cell-title" style={{ fontSize: '0.88rem' }}>{item.name}</div>
                      <div className="admin-cell-sub">{item.role}{item.company ? ` · ${item.company}` : ''}</div>
                    </div>
                  </div>
                  <div className="admin-actions-cell">
                    <button
                      type="button"
                      className="admin-icon-btn"
                      onClick={() => {
                        setEditing(item);
                        setModalOpen(true);
                      }}
                      aria-label={`Edit ${item.name}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="admin-icon-btn is-danger"
                      onClick={() => setConfirmDelete(item)}
                      aria-label={`Delete ${item.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {modalOpen && (
        <TestimonialFormModal
          key={editing?.id || 'new'}
          open={modalOpen}
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete Testimonial"
        message={`Are you sure you want to delete the review from "${confirmDelete?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </>
  );
}

export function AdminTestimonialsPage() {
  return (
    <AdminLayout
      title="Manage Testimonials"
      subtitle="Control client reviews, ratings, and photos displayed across the site"
    >
      <TestimonialsContent />
    </AdminLayout>
  );
}
