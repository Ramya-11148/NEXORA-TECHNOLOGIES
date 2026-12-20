import { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { AdminLayout, useAdminToast } from '../../components/admin/AdminLayout';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { ImageUploader } from '../../components/admin/ImageUploader';
import { useData } from '../../context/DataContext';
import { deleteImageRef, isValidHttpUrl } from '../../utils/mediaStorage';

function SettingsContent() {
  const { settings, updateSettings, resetAllData } = useData();
  const { notify } = useAdminToast();
  const [form, setForm] = useState({
    ...settings,
    socials: {
      linkedin: settings.socials?.linkedin || '',
      twitter: settings.socials?.twitter || '',
      github: settings.socials?.github || '',
      instagram: settings.socials?.instagram || '',
    },
  });
  const [errors, setErrors] = useState({});
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.companyName.trim()) next.companyName = 'Company name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) next.phone = 'Please enter a valid phone number.';
    if (!form.address.trim()) next.address = 'Address is required.';
    if (form.socials.linkedin.trim() && !isValidHttpUrl(form.socials.linkedin)) {
      next.linkedin = 'Enter a valid http(s) URL.';
    }
    if (form.socials.twitter.trim() && !isValidHttpUrl(form.socials.twitter)) {
      next.twitter = 'Enter a valid http(s) URL.';
    }
    if (form.socials.github.trim() && !isValidHttpUrl(form.socials.github)) {
      next.github = 'Enter a valid http(s) URL.';
    }
    if (form.socials.instagram.trim() && !isValidHttpUrl(form.socials.instagram)) {
      next.instagram = 'Enter a valid http(s) URL.';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    if (settings.logo && settings.logo !== form.logo) {
      deleteImageRef(settings.logo);
    }
    updateSettings(form);
    notify('Website settings saved and synced across public site');
  };

  const handleResetAll = () => {
    resetAllData();
    setConfirmReset(false);
    notify('Demo content reset to default sample data');
    window.setTimeout(() => window.location.reload(), 300);
  };

  return (
    <>
      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <section className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="admin-card-header" style={{ marginBottom: 0 }}>
            <h2 className="admin-card-title">Brand Identity &amp; Logo</h2>
          </div>

          <ImageUploader
            label="Company Logo (Optional — uses default BrandMark when empty)"
            value={form.logo}
            onChange={(logo) => setForm((p) => ({ ...p, logo }))}
          />

          <div className="admin-form-grid">
            <div className="admin-field">
              <label htmlFor="st-name" className="admin-label">Company Name *</label>
              <input
                id="st-name"
                className={`admin-input ${errors.companyName ? 'has-error' : ''}`}
                value={form.companyName}
                onChange={(e) => {
                  setForm((p) => ({ ...p, companyName: e.target.value }));
                  if (errors.companyName) setErrors((p) => ({ ...p, companyName: '' }));
                }}
              />
              {errors.companyName && <span className="admin-field-error">{errors.companyName}</span>}
            </div>

            <div className="admin-field">
              <label htmlFor="st-short" className="admin-label">Navbar Short Name</label>
              <input
                id="st-short"
                className="admin-input"
                value={form.shortName}
                onChange={(e) => setForm((p) => ({ ...p, shortName: e.target.value }))}
              />
            </div>

            <div className="admin-field admin-field-full">
              <label htmlFor="st-tagline" className="admin-label">Tagline</label>
              <input
                id="st-tagline"
                className="admin-input"
                value={form.tagline}
                onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
              />
            </div>
          </div>
        </section>

        <section className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="admin-card-header" style={{ marginBottom: 0 }}>
            <h2 className="admin-card-title">Contact Information</h2>
          </div>

          <div className="admin-form-grid">
            <div className="admin-field">
              <label htmlFor="st-email" className="admin-label">Email Address *</label>
              <input
                id="st-email"
                type="email"
                className={`admin-input ${errors.email ? 'has-error' : ''}`}
                value={form.email}
                onChange={(e) => {
                  setForm((p) => ({ ...p, email: e.target.value }));
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
              />
              {errors.email && <span className="admin-field-error">{errors.email}</span>}
            </div>

            <div className="admin-field">
              <label htmlFor="st-phone" className="admin-label">Phone Number *</label>
              <input
                id="st-phone"
                className={`admin-input ${errors.phone ? 'has-error' : ''}`}
                value={form.phone}
                onChange={(e) => {
                  setForm((p) => ({ ...p, phone: e.target.value }));
                  if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                }}
              />
              {errors.phone && <span className="admin-field-error">{errors.phone}</span>}
            </div>

            <div className="admin-field">
              <label htmlFor="st-address" className="admin-label">Address *</label>
              <input
                id="st-address"
                className={`admin-input ${errors.address ? 'has-error' : ''}`}
                value={form.address}
                onChange={(e) => {
                  setForm((p) => ({ ...p, address: e.target.value }));
                  if (errors.address) setErrors((p) => ({ ...p, address: '' }));
                }}
              />
              {errors.address && <span className="admin-field-error">{errors.address}</span>}
            </div>

            <div className="admin-field">
              <label htmlFor="st-hours" className="admin-label">Working Hours</label>
              <input
                id="st-hours"
                className="admin-input"
                value={form.hours}
                onChange={(e) => setForm((p) => ({ ...p, hours: e.target.value }))}
              />
            </div>
          </div>
        </section>

        <section className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="admin-card-header" style={{ marginBottom: 0 }}>
            <h2 className="admin-card-title">Social Media Links</h2>
          </div>

          <div className="admin-form-grid">
            <div className="admin-field">
              <label htmlFor="st-li" className="admin-label">LinkedIn</label>
              <input
                id="st-li"
                className={`admin-input ${errors.linkedin ? 'has-error' : ''}`}
                placeholder="https://linkedin.com/..."
                value={form.socials.linkedin}
                onChange={(e) => {
                  setForm((p) => ({ ...p, socials: { ...p.socials, linkedin: e.target.value } }));
                  if (errors.linkedin) setErrors((p) => ({ ...p, linkedin: '' }));
                }}
              />
              {errors.linkedin && <span className="admin-field-error">{errors.linkedin}</span>}
            </div>

            <div className="admin-field">
              <label htmlFor="st-tw" className="admin-label">X / Twitter</label>
              <input
                id="st-tw"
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

            <div className="admin-field">
              <label htmlFor="st-gh" className="admin-label">GitHub</label>
              <input
                id="st-gh"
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

            <div className="admin-field">
              <label htmlFor="st-ig" className="admin-label">Instagram</label>
              <input
                id="st-ig"
                className={`admin-input ${errors.instagram ? 'has-error' : ''}`}
                placeholder="https://instagram.com/..."
                value={form.socials.instagram}
                onChange={(e) => {
                  setForm((p) => ({ ...p, socials: { ...p.socials, instagram: e.target.value } }));
                  if (errors.instagram) setErrors((p) => ({ ...p, instagram: '' }));
                }}
              />
              {errors.instagram && <span className="admin-field-error">{errors.instagram}</span>}
            </div>
          </div>
        </section>

        <section className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="admin-card-header" style={{ marginBottom: 0 }}>
            <h2 className="admin-card-title">Footer Content</h2>
          </div>

          <div className="admin-field">
            <label htmlFor="st-footer-desc" className="admin-label">Footer Description</label>
            <textarea
              id="st-footer-desc"
              className="admin-textarea"
              value={form.footerDescription}
              onChange={(e) => setForm((p) => ({ ...p, footerDescription: e.target.value }))}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="st-copy" className="admin-label">Copyright Line (after year)</label>
            <input
              id="st-copy"
              className="admin-input"
              value={form.copyrightText}
              onChange={(e) => setForm((p) => ({ ...p, copyrightText: e.target.value }))}
            />
          </div>
        </section>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="admin-btn admin-btn-secondary"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={16} />
            Reset All Demo Data
          </button>

          <button type="submit" className="admin-btn admin-btn-primary">
            <Save size={16} />
            Save Website Settings
          </button>
        </div>
      </form>

      <ConfirmDialog
        open={confirmReset}
        title="Reset All Demo Data"
        message="This will reset all Services, Team members, Projects, Testimonials, Messages, and Website Settings back to their default sample values."
        confirmLabel="Reset Everything"
        variant="warning"
        onConfirm={handleResetAll}
        onCancel={() => setConfirmReset(false)}
      />
    </>
  );
}

export function AdminSettingsPage() {
  return (
    <AdminLayout
      title="Website Settings"
      subtitle="Configure brand identity, contact details, social links, and footer content"
    >
      <SettingsContent />
    </AdminLayout>
  );
}
