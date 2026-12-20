import { useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  FolderKanban,
  Pencil,
  Plus,
  Search,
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
  title: '',
  category: 'Web App',
  client: '',
  year: String(new Date().getFullYear()),
  image: '',
  description: '',
  tags: '',
  url: '',
  challenge: '',
  solution: '',
  impact: '',
};

function ProjectFormModal({ open, initial, onClose, onSave }) {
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
      next.title = 'Project name is required.';
    }
    if (!form.category.trim()) {
      next.category = 'Category is required.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = 'Description must be at least 15 characters.';
    }
    if (form.url.trim()) {
      try {
        const parsed = new URL(form.url.trim());
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          next.url = 'URL must start with http:// or https://';
        }
      } catch {
        next.url = 'Please enter a valid URL (e.g. https://example.com).';
      }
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
          <h3>{isEditing ? 'Edit Project' : 'Add New Project'}</h3>
          <button type="button" className="admin-icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="admin-modal-body">
            <ImageUploader
              label="Project Thumbnail"
              value={form.image}
              onChange={(image) => setForm((p) => ({ ...p, image }))}
              aspect="wide"
              presets={[
                { label: 'Healthcare', value: '/images/project-healthcare.jpg' },
                { label: 'Commerce', value: '/images/project-ecommerce.jpg' },
                { label: 'Chatbot', value: '/images/project-chatbot.jpg' },
                { label: 'Learning', value: '/images/project-learning.jpg' },
                { label: 'Automation', value: '/images/project-automation.jpg' },
              ]}
            />

            <div className="admin-form-grid">
              <div className="admin-field">
                <label htmlFor="prj-title" className="admin-label">Project Name *</label>
                <input
                  id="prj-title"
                  className={`admin-input ${errors.title ? 'has-error' : ''}`}
                  placeholder="Next-Gen FinTech Dashboard"
                  value={form.title}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, title: e.target.value }));
                    if (errors.title) setErrors((p) => ({ ...p, title: '' }));
                  }}
                />
                {errors.title && <span className="admin-field-error">{errors.title}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="prj-cat" className="admin-label">Project Category *</label>
                <input
                  id="prj-cat"
                  className={`admin-input ${errors.category ? 'has-error' : ''}`}
                  placeholder="Web App / Mobile App / AI & Automation"
                  value={form.category}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, category: e.target.value }));
                    if (errors.category) setErrors((p) => ({ ...p, category: '' }));
                  }}
                />
                {errors.category && <span className="admin-field-error">{errors.category}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="prj-client" className="admin-label">Client Name</label>
                <input
                  id="prj-client"
                  className="admin-input"
                  placeholder="Acme Digital"
                  value={form.client}
                  onChange={(e) => setForm((p) => ({ ...p, client: e.target.value }))}
                />
              </div>

              <div className="admin-field">
                <label htmlFor="prj-year" className="admin-label">Year</label>
                <input
                  id="prj-year"
                  className="admin-input"
                  placeholder="2026"
                  value={form.year}
                  onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
                />
              </div>

              <div className="admin-field admin-field-full">
                <label htmlFor="prj-desc" className="admin-label">Project Description *</label>
                <textarea
                  id="prj-desc"
                  className={`admin-textarea ${errors.description ? 'has-error' : ''}`}
                  placeholder="Summarize the project scope, user value, and technical highlights..."
                  value={form.description}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, description: e.target.value }));
                    if (errors.description) setErrors((p) => ({ ...p, description: '' }));
                  }}
                />
                {errors.description && <span className="admin-field-error">{errors.description}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="prj-tags" className="admin-label">Technologies (comma separated)</label>
                <input
                  id="prj-tags"
                  className="admin-input"
                  placeholder="React, Node.js, MongoDB"
                  value={form.tags}
                  onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                />
              </div>

              <div className="admin-field">
                <label htmlFor="prj-url" className="admin-label">Project URL</label>
                <input
                  id="prj-url"
                  className={`admin-input ${errors.url ? 'has-error' : ''}`}
                  placeholder="https://example.com"
                  value={form.url}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, url: e.target.value }));
                    if (errors.url) setErrors((p) => ({ ...p, url: '' }));
                  }}
                />
                {errors.url && <span className="admin-field-error">{errors.url}</span>}
              </div>

              <div className="admin-field admin-field-full">
                <label htmlFor="prj-impact" className="admin-label">Impact Highlights (comma separated)</label>
                <input
                  id="prj-impact"
                  className="admin-input"
                  placeholder="42% faster onboarding, 2x conversions"
                  value={form.impact}
                  onChange={(e) => setForm((p) => ({ ...p, impact: e.target.value }))}
                />
              </div>
            </div>
          </div>

          <div className="admin-modal-footer">
            <button type="button" className="admin-btn admin-btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {isEditing ? 'Save Changes' : 'Add Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ProjectsContent() {
  const { projects, addProject, updateProject, deleteProject } = useData();
  const { notify } = useAdminToast();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
    [projects]
  );

  useEffect(() => {
    if (catFilter !== 'All' && !categories.includes(catFilter)) {
      setCatFilter('All');
    }
  }, [categories, catFilter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat = catFilter === 'All' || p.category === catFilter;
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [projects, search, catFilter]);

  const handleSave = (form) => {
    if (editing?.id) {
      const res = updateProject(editing.id, form);
      if (res.ok) {
        if (editing.image && editing.image !== form.image) {
          deleteImageRef(editing.image);
        }
        notify(`Updated project "${form.title}"`);
      }
      return res;
    }
    const res = addProject(form);
    if (res.ok) notify(`Added project "${form.title}"`);
    return res;
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.image) deleteImageRef(confirmDelete.image);
    deleteProject(confirmDelete.id);
    notify(`Deleted project "${confirmDelete.title}"`);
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
              placeholder="Search projects or technologies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="admin-filter-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`admin-filter-pill ${catFilter === cat ? 'is-active' : ''}`}
                  onClick={() => setCatFilter(cat)}
                >
                  {cat}
                </button>
              ))}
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
              Add Project
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="admin-card">
          <div className="admin-empty-state">
            <FolderKanban size={30} />
            <p>No projects found matching your filters.</p>
          </div>
        </div>
      ) : (
        <div className="admin-cards-grid">
          {filtered.map((project) => (
            <article key={project.id} className="admin-item-card">
              <div className="admin-item-media">
                <MediaImage src={project.image} alt={project.title} fallbackLabel={project.title} />
                <div style={{ position: 'absolute', top: '0.65rem', left: '0.65rem', display: 'flex', gap: '0.4rem' }}>
                  <span className="admin-badge is-cyan" style={{ backdropFilter: 'blur(8px)', background: 'rgba(5,8,20,0.75)' }}>
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="admin-item-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <h3 className="admin-cell-title" style={{ fontSize: '1rem' }}>{project.title}</h3>
                  <span className="admin-helper">{project.year}</span>
                </div>
                <p className="admin-muted-text" style={{ fontSize: '0.82rem', lineHeight: 1.55 }}>
                  {project.description.length > 105
                    ? `${project.description.slice(0, 105)}...`
                    : project.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
                  {(project.tags || []).slice(0, 4).map((tag) => (
                    <span key={tag} className="admin-badge is-purple">{tag}</span>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid rgba(148,163,214,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="admin-btn admin-btn-secondary admin-btn-sm"
                    >
                      <ExternalLink size={13} />
                      Visit
                    </a>
                  ) : (
                    <span className="admin-helper">{project.client}</span>
                  )}
                  <div className="admin-actions-cell">
                    <button
                      type="button"
                      className="admin-icon-btn"
                      onClick={() => {
                        setEditing({
                          ...project,
                          tags: Array.isArray(project.tags) ? project.tags.join(', ') : '',
                          impact: Array.isArray(project.impact) ? project.impact.join(', ') : '',
                        });
                        setModalOpen(true);
                      }}
                      aria-label={`Edit ${project.title}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="admin-icon-btn is-danger"
                      onClick={() => setConfirmDelete(project)}
                      aria-label={`Delete ${project.title}`}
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
        <ProjectFormModal
          key={editing?.id || 'new'}
          open={modalOpen}
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete Project"
        message={`Are you sure you want to delete "${confirmDelete?.title}"? It will be removed from the public portfolio immediately.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </>
  );
}

export function AdminProjectsPage() {
  return (
    <AdminLayout
      title="Manage Projects"
      subtitle="Add, edit, upload thumbnails, and delete portfolio projects synced live"
    >
      <ProjectsContent />
    </AdminLayout>
  );
}
