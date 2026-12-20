import { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { AdminLayout, useAdminToast } from '../../components/admin/AdminLayout';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { ImageUploader } from '../../components/admin/ImageUploader';
import { MediaImage } from '../../components/MediaImage';
import { useData } from '../../context/DataContext';
import { deleteImageRef } from '../../utils/mediaStorage';

const ICON_OPTIONS = [
  { id: 'Smartphone', label: 'Mobile', Icon: Smartphone },
  { id: 'Globe', label: 'Web', Icon: Globe },
  { id: 'Cpu', label: 'AI / CPU', Icon: Cpu },
  { id: 'Layers', label: 'Design', Icon: Layers },
  { id: 'Cloud', label: 'Cloud', Icon: Cloud },
  { id: 'Code2', label: 'Code', Icon: Code2 },
  { id: 'Database', label: 'Data', Icon: Database },
  { id: 'ShieldCheck', label: 'Security', Icon: ShieldCheck },
  { id: 'Sparkles', label: 'Strategy', Icon: Sparkles },
];

const ICON_LOOKUP = Object.fromEntries(ICON_OPTIONS.map((i) => [i.id, i.Icon]));

const EMPTY_FORM = {
  title: '',
  category: 'Web',
  icon: 'Cpu',
  image: '',
  summary: '',
  items: '',
  metric: '',
  enabled: true,
};

function ServiceModal({ open, initial, onClose, onSave }) {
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
    if (!form.title.trim() || form.title.trim().length < 2) {
      next.title = 'Service title is required.';
    }
    if (!form.category.trim()) {
      next.category = 'Category is required.';
    }
    if (!form.summary.trim() || form.summary.trim().length < 10) {
      next.summary = 'Please provide a concise description (at least 10 characters).';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    const res = onSave(form);
    if (!res.ok) {
      setErrors({ title: res.error });
      return;
    }
    onClose();
  };

  return (
    <div className="admin-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h3>{isEditing ? 'Edit Service' : 'Add New Service'}</h3>
          <button type="button" className="admin-icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="admin-modal-body">
            <div className="admin-form-grid">
              <div className="admin-field">
                <label htmlFor="svc-title" className="admin-label">Service Title *</label>
                <input
                  id="svc-title"
                  className={`admin-input ${errors.title ? 'has-error' : ''}`}
                  placeholder="Cloud DevOps Engineering"
                  value={form.title}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, title: e.target.value }));
                    if (errors.title) setErrors((p) => ({ ...p, title: '' }));
                  }}
                />
                {errors.title && <span className="admin-field-error">{errors.title}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="svc-category" className="admin-label">Category *</label>
                <input
                  id="svc-category"
                  className={`admin-input ${errors.category ? 'has-error' : ''}`}
                  placeholder="Cloud / Web / Mobile / AI"
                  value={form.category}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, category: e.target.value }));
                    if (errors.category) setErrors((p) => ({ ...p, category: '' }));
                  }}
                />
                {errors.category && <span className="admin-field-error">{errors.category}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="svc-icon" className="admin-label">Service Icon</label>
                <select
                  id="svc-icon"
                  className="admin-select"
                  value={form.icon}
                  onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label} ({opt.id})
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-field">
                <label htmlFor="svc-metric" className="admin-label">Highlight Metric</label>
                <input
                  id="svc-metric"
                  className="admin-input"
                  placeholder="99.98% Target Uptime"
                  value={form.metric}
                  onChange={(e) => setForm((p) => ({ ...p, metric: e.target.value }))}
                />
              </div>

              <div className="admin-field admin-field-full">
                <label htmlFor="svc-desc" className="admin-label">Description *</label>
                <textarea
                  id="svc-desc"
                  className={`admin-textarea ${errors.summary ? 'has-error' : ''}`}
                  placeholder="Describe what this service delivers for clients..."
                  value={form.summary}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, summary: e.target.value }));
                    if (errors.summary) setErrors((p) => ({ ...p, summary: '' }));
                  }}
                />
                {errors.summary && <span className="admin-field-error">{errors.summary}</span>}
              </div>

              <div className="admin-field admin-field-full">
                <label htmlFor="svc-items" className="admin-label">Features (one per line)</label>
                <textarea
                  id="svc-items"
                  className="admin-textarea"
                  placeholder={'CI/CD Automation\nKubernetes Scaling\nCloud Security Audits'}
                  value={form.items}
                  onChange={(e) => setForm((p) => ({ ...p, items: e.target.value }))}
                />
              </div>

              <div className="admin-field admin-field-full">
                <ImageUploader
                  label="Service Image (Optional)"
                  value={form.image}
                  onChange={(image) => setForm((p) => ({ ...p, image }))}
                  aspect="wide"
                  presets={[
                    { label: 'AI', value: '/images/project-chatbot.jpg' },
                    { label: 'Web', value: '/images/project-ecommerce.jpg' },
                    { label: 'Automation', value: '/images/project-automation.jpg' },
                  ]}
                />
              </div>

              <div className="admin-field admin-field-full">
                <label className={`admin-switch ${form.enabled ? 'is-on' : ''}`}>
                  <input
                    type="checkbox"
                    checked={form.enabled}
                    onChange={(e) => setForm((p) => ({ ...p, enabled: e.target.checked }))}
                    style={{ display: 'none' }}
                  />
                  <span className="admin-switch-track" />
                  <span className="admin-label" style={{ margin: 0 }}>
                    {form.enabled ? 'Visible on public website' : 'Hidden from public website'}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="admin-modal-footer">
            <button type="button" className="admin-btn admin-btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {isEditing ? 'Save Changes' : 'Add Service'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ServicesContent() {
  const { services, addService, updateService, toggleServiceStatus, deleteService } = useData();
  const { notify } = useAdminToast();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((svc) => {
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Active' && svc.enabled !== false) ||
        (statusFilter === 'Hidden' && svc.enabled === false);
      const matchesSearch =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        (svc.category || '').toLowerCase().includes(q) ||
        (svc.summary || '').toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [services, search, statusFilter]);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (svc) => {
    setEditing({
      ...svc,
      items: Array.isArray(svc.items) ? svc.items.join('\n') : svc.items || '',
      enabled: svc.enabled !== false,
    });
    setModalOpen(true);
  };

  const handleSave = (form) => {
    if (editing?.id) {
      const res = updateService(editing.id, form);
      if (res.ok) {
        if (editing.image && editing.image !== form.image) {
          deleteImageRef(editing.image);
        }
        notify(`Updated service "${form.title}"`);
      }
      return res;
    }
    const res = addService(form);
    if (res.ok) notify(`Added service "${form.title}"`);
    return res;
  };

  const handleConfirmDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.image) deleteImageRef(confirmDelete.image);
    deleteService(confirmDelete.id);
    notify(`Deleted service "${confirmDelete.title}"`);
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
              placeholder="Search services by title or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="admin-filter-pills">
              {['All', 'Active', 'Hidden'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`admin-filter-pill ${statusFilter === tab ? 'is-active' : ''}`}
                  onClick={() => setStatusFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button type="button" className="admin-btn admin-btn-primary admin-btn-sm" onClick={openAdd}>
              <Plus size={15} />
              Add Service
            </button>
          </div>
        </div>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div className="admin-empty-state">
            <Briefcase size={30} />
            <p>No services match your search or filter.</p>
          </div>
        ) : (
          <div className="admin-table-wrap" style={{ border: 'none', borderRadius: 0 }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Category</th>
                  <th>Features</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((svc) => {
                  const Icon = ICON_LOOKUP[svc.icon] || Cpu;
                  const isActive = svc.enabled !== false;
                  return (
                    <tr key={svc.id}>
                      <td>
                        <div className="admin-cell-primary">
                          <div className="admin-thumb" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22d3ee' }}>
                            {svc.image ? (
                              <MediaImage src={svc.image} alt={svc.title} fallbackLabel={svc.title} />
                            ) : (
                              <Icon size={20} />
                            )}
                          </div>
                          <div>
                            <div className="admin-cell-title">{svc.title}</div>
                            <div className="admin-cell-sub" style={{ maxWidth: 320 }}>
                              {svc.summary.length > 78 ? `${svc.summary.slice(0, 78)}...` : svc.summary}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="admin-badge is-purple">{svc.category || 'Digital'}</span>
                      </td>
                      <td>{Array.isArray(svc.items) ? svc.items.length : 0} items</td>
                      <td>
                        <button
                          type="button"
                          className={`admin-switch ${isActive ? 'is-on' : ''}`}
                          onClick={() => {
                            toggleServiceStatus(svc.id);
                            notify(`${svc.title} ${isActive ? 'hidden from' : 'enabled on'} public site`);
                          }}
                          aria-label={`Toggle ${svc.title} visibility`}
                        >
                          <span className="admin-switch-track" />
                          <span className={`admin-badge ${isActive ? 'is-success' : 'is-muted'}`}>
                            {isActive ? 'Active' : 'Hidden'}
                          </span>
                        </button>
                      </td>
                      <td>
                        <div className="admin-actions-cell">
                          <button
                            type="button"
                            className="admin-icon-btn"
                            onClick={() => openEdit(svc)}
                            aria-label={`Edit ${svc.title}`}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="admin-icon-btn is-danger"
                            onClick={() => setConfirmDelete(svc)}
                            aria-label={`Delete ${svc.title}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <ServiceModal
          key={editing?.id || 'new'}
          open={modalOpen}
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete Service"
        message={`Are you sure you want to delete "${confirmDelete?.title}"? It will be removed immediately from the public website services section.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </>
  );
}

export function AdminServicesPage() {
  return (
    <AdminLayout
      title="Manage Services"
      subtitle="Add, edit, toggle visibility, or remove services synced with /services and Home"
    >
      <ServicesContent />
    </AdminLayout>
  );
}
