import { useEffect, useMemo, useState } from 'react';
import {
  Eye,
  Github,
  Linkedin,
  Mail,
  Pencil,
  Plus,
  Search,
  Trash2,
  Twitter,
  Users,
  X,
} from 'lucide-react';
import { AdminLayout, useAdminToast } from '../../components/admin/AdminLayout';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { ImageUploader } from '../../components/admin/ImageUploader';
import { MediaImage } from '../../components/MediaImage';
import { useData } from '../../context/DataContext';
import { deleteImageRef, isValidHttpUrl } from '../../utils/mediaStorage';

const EMPTY_FORM = {
  name: '',
  role: '',
  department: 'Engineering',
  email: '',
  image: '',
  bio: '',
  skills: '',
  socials: {
    linkedin: '',
    github: '',
    twitter: '',
  },
};

function TeamFormModal({ open, initial, onClose, onSave }) {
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
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Full name is required.';
    }
    if (!form.role.trim()) {
      next.role = 'Designation is required.';
    }
    if (!form.department.trim()) {
      next.department = 'Department is required.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.bio.trim() || form.bio.trim().length < 10) {
      next.bio = 'Short biography should be at least 10 characters.';
    }
    if (form.socials.linkedin.trim() && !isValidHttpUrl(form.socials.linkedin)) {
      next.linkedin = 'Enter a valid http(s) URL.';
    }
    if (form.socials.github.trim() && !isValidHttpUrl(form.socials.github)) {
      next.github = 'Enter a valid http(s) URL.';
    }
    if (form.socials.twitter.trim() && !isValidHttpUrl(form.socials.twitter)) {
      next.twitter = 'Enter a valid http(s) URL.';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    const res = onSave(form);
    if (!res.ok) {
      setErrors({ name: res.error });
      return;
    }
    onClose();
  };

  return (
    <div className="admin-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h3>{isEditing ? 'Edit Team Member' : 'Add Team Member'}</h3>
          <button type="button" className="admin-icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="admin-modal-body">
            <ImageUploader
              label="Profile Image"
              value={form.image}
              onChange={(image) => setForm((p) => ({ ...p, image }))}
              presets={[
                { label: 'CEO', value: '/images/team-ceo.svg' },
                { label: 'PM', value: '/images/team-pm.svg' },
                { label: 'Web', value: '/images/team-web.svg' },
                { label: 'Mobile', value: '/images/team-mobile.svg' },
                { label: 'AI', value: '/images/team-ai.svg' },
                { label: 'UI/UX', value: '/images/team-uiux.svg' },
              ]}
            />

            <div className="admin-form-grid">
              <div className="admin-field">
                <label htmlFor="tm-name" className="admin-label">Full Name *</label>
                <input
                  id="tm-name"
                  className={`admin-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="Kavya Sundar"
                  value={form.name}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, name: e.target.value }));
                    if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                  }}
                />
                {errors.name && <span className="admin-field-error">{errors.name}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="tm-role" className="admin-label">Designation *</label>
                <input
                  id="tm-role"
                  className={`admin-input ${errors.role ? 'has-error' : ''}`}
                  placeholder="Senior Frontend Architect"
                  value={form.role}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, role: e.target.value }));
                    if (errors.role) setErrors((p) => ({ ...p, role: '' }));
                  }}
                />
                {errors.role && <span className="admin-field-error">{errors.role}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="tm-dept" className="admin-label">Department *</label>
                <input
                  id="tm-dept"
                  className={`admin-input ${errors.department ? 'has-error' : ''}`}
                  placeholder="Web Engineering"
                  value={form.department}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, department: e.target.value }));
                    if (errors.department) setErrors((p) => ({ ...p, department: '' }));
                  }}
                />
                {errors.department && <span className="admin-field-error">{errors.department}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="tm-email" className="admin-label">Email</label>
                <input
                  id="tm-email"
                  type="email"
                  className={`admin-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="member@company.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, email: e.target.value }));
                    if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                  }}
                />
                {errors.email && <span className="admin-field-error">{errors.email}</span>}
              </div>

              <div className="admin-field admin-field-full">
                <label htmlFor="tm-bio" className="admin-label">Short Biography *</label>
                <textarea
                  id="tm-bio"
                  className={`admin-textarea ${errors.bio ? 'has-error' : ''}`}
                  placeholder="Brief summary of expertise and leadership..."
                  value={form.bio}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, bio: e.target.value }));
                    if (errors.bio) setErrors((p) => ({ ...p, bio: '' }));
                  }}
                />
                {errors.bio && <span className="admin-field-error">{errors.bio}</span>}
              </div>

              <div className="admin-field admin-field-full">
                <label htmlFor="tm-skills" className="admin-label">Skills (comma separated)</label>
                <input
                  id="tm-skills"
                  className="admin-input"
                  placeholder="React, Node.js, Design Systems"
                  value={form.skills}
                  onChange={(e) => setForm((p) => ({ ...p, skills: e.target.value }))}
                />
              </div>

              <div className="admin-field">
                <label htmlFor="tm-linkedin" className="admin-label">LinkedIn URL</label>
                <input
                  id="tm-linkedin"
                  className={`admin-input ${errors.linkedin ? 'has-error' : ''}`}
                  placeholder="https://linkedin.com/in/..."
                  value={form.socials.linkedin}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, socials: { ...p.socials, linkedin: e.target.value } }));
                    if (errors.linkedin) setErrors((p) => ({ ...p, linkedin: '' }));
                  }}
                />
                {errors.linkedin && <span className="admin-field-error">{errors.linkedin}</span>}
              </div>

              <div className="admin-field">
                <label htmlFor="tm-github" className="admin-label">GitHub URL</label>
                <input
                  id="tm-github"
                  className={`admin-input ${errors.github ? 'has-error' : ''}`}
                  placeholder="https://github.com/..."
                  value={form.socials.github}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, socials: { ...p.socials, github: e.target.value } }));
                    if (errors.github) setErrors((p) => ({ ...p, github: '' }));
                  }}
                />
                {errors.github && <span className="admin-field-error">{errors.github}</span>}
              </div>

              <div className="admin-field admin-field-full">
                <label htmlFor="tm-twitter" className="admin-label">X / Twitter URL</label>
                <input
                  id="tm-twitter"
                  className={`admin-input ${errors.twitter ? 'has-error' : ''}`}
                  placeholder="https://x.com/..."
                  value={form.socials.twitter}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, socials: { ...p.socials, twitter: e.target.value } }));
                    if (errors.twitter) setErrors((p) => ({ ...p, twitter: '' }));
                  }}
                />
                {errors.twitter && <span className="admin-field-error">{errors.twitter}</span>}
              </div>
            </div>
          </div>

          <div className="admin-modal-footer">
            <button type="button" className="admin-btn admin-btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {isEditing ? 'Save Changes' : 'Add Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function TeamViewModal({ member, onClose }) {
  useEffect(() => {
    if (!member) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [member, onClose]);

  if (!member) return null;
  return (
    <div className="admin-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="admin-modal admin-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h3>Team Member Profile</h3>
          <button type="button" className="admin-icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="admin-modal-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="admin-thumb is-round" style={{ width: 72, height: 72 }}>
              <MediaImage src={member.image} alt={member.name} fallbackLabel={member.name} variant="avatar" />
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#fff' }}>{member.name}</h4>
              <div className="admin-badge is-cyan" style={{ marginTop: '0.25rem' }}>{member.role}</div>
              <div className="admin-cell-sub" style={{ marginTop: '0.3rem' }}>{member.department}</div>
            </div>
          </div>

          <p className="admin-muted-text" style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>{member.bio}</p>

          {member.email && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: '#cbd5e1' }}>
              <Mail size={15} style={{ color: '#22d3ee' }} />
              {member.email}
            </div>
          )}

          {Array.isArray(member.skills) && member.skills.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {member.skills.map((skill) => (
                <span key={skill} className="admin-badge is-purple">{skill}</span>
              ))}
            </div>
          )}

          {(member.socials?.linkedin || member.socials?.github || member.socials?.twitter) && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {member.socials.linkedin && (
                <a href={member.socials.linkedin} target="_blank" rel="noreferrer" className="admin-icon-btn" aria-label="LinkedIn">
                  <Linkedin size={16} />
                </a>
              )}
              {member.socials.github && (
                <a href={member.socials.github} target="_blank" rel="noreferrer" className="admin-icon-btn" aria-label="GitHub">
                  <Github size={16} />
                </a>
              )}
              {member.socials.twitter && (
                <a href={member.socials.twitter} target="_blank" rel="noreferrer" className="admin-icon-btn" aria-label="Twitter">
                  <Twitter size={16} />
                </a>
              )}
            </div>
          )}
        </div>
        <div className="admin-modal-footer">
          <button type="button" className="admin-btn admin-btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

function TeamContent() {
  const { team, addTeamMember, updateTeamMember, deleteTeamMember } = useData();
  const { notify } = useAdminToast();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(team.map((m) => m.department).filter(Boolean)))],
    [team]
  );

  useEffect(() => {
    if (deptFilter !== 'All' && !departments.includes(deptFilter)) {
      setDeptFilter('All');
    }
  }, [departments, deptFilter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return team.filter((m) => {
      const matchesDept = deptFilter === 'All' || m.department === deptFilter;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        (m.department || '').toLowerCase().includes(q) ||
        (m.email || '').toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [team, search, deptFilter]);

  const handleSave = (form) => {
    if (editing?.id) {
      const res = updateTeamMember(editing.id, form);
      if (res.ok) {
        if (editing.image && editing.image !== form.image) {
          deleteImageRef(editing.image);
        }
        notify(`Updated team member "${form.name}"`);
      }
      return res;
    }
    const res = addTeamMember(form);
    if (res.ok) notify(`Added team member "${form.name}"`);
    return res;
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    if (confirmDelete.image) deleteImageRef(confirmDelete.image);
    deleteTeamMember(confirmDelete.id);
    notify(`Removed "${confirmDelete.name}" from team`);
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
              placeholder="Search team by name, role, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="admin-filter-pills">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  className={`admin-filter-pill ${deptFilter === dept ? 'is-active' : ''}`}
                  onClick={() => setDeptFilter(dept)}
                >
                  {dept}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="admin-btn admin-btn-primary admin-btn-sm"
              onClick={() => {
                setEditing(null);
                setFormOpen(true);
              }}
            >
              <Plus size={15} />
              Add Member
            </button>
          </div>
        </div>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div className="admin-empty-state">
            <Users size={30} />
            <p>No team members match your search.</p>
          </div>
        ) : (
          <div className="admin-table-wrap" style={{ border: 'none', borderRadius: 0 }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Skills</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((member) => (
                  <tr key={member.id}>
                    <td>
                      <div className="admin-cell-primary">
                        <div className="admin-thumb is-round">
                          <MediaImage
                            src={member.image}
                            alt={member.name}
                            fallbackLabel={member.name}
                            variant="avatar"
                          />
                        </div>
                        <div>
                          <div className="admin-cell-title">{member.name}</div>
                          <div className="admin-cell-sub">{member.role}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="admin-badge is-cyan">{member.department || 'Engineering'}</span>
                    </td>
                    <td>{member.email || '—'}</td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                        {(member.skills || []).slice(0, 2).map((s) => (
                          <span key={s} className="admin-badge is-purple">{s}</span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div className="admin-actions-cell">
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => setViewing(member)}
                          aria-label={`View ${member.name}`}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => {
                            setEditing({
                              ...member,
                              skills: Array.isArray(member.skills) ? member.skills.join(', ') : '',
                              socials: {
                                linkedin: member.socials?.linkedin || '',
                                github: member.socials?.github || '',
                                twitter: member.socials?.twitter || '',
                              },
                            });
                            setFormOpen(true);
                          }}
                          aria-label={`Edit ${member.name}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="admin-icon-btn is-danger"
                          onClick={() => setConfirmDelete(member)}
                          aria-label={`Delete ${member.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {formOpen && (
        <TeamFormModal
          key={editing?.id || 'new'}
          open={formOpen}
          initial={editing}
          onClose={() => setFormOpen(false)}
          onSave={handleSave}
        />
      )}

      <TeamViewModal member={viewing} onClose={() => setViewing(null)} />

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Remove Team Member"
        message={`Are you sure you want to remove "${confirmDelete?.name}"? They will disappear immediately from the public Team page.`}
        confirmLabel="Remove"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </>
  );
}

export function AdminTeamPage() {
  return (
    <AdminLayout
      title="Manage Team"
      subtitle="Full CRUD directory synchronized directly with the public /team page"
    >
      <TeamContent />
    </AdminLayout>
  );
}
