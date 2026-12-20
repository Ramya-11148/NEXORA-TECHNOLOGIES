import { useRef, useState } from 'react';
import { ArrowDownRight, Briefcase, CheckCircle2, FileText, Info, MapPin, Send, UploadCloud } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../hooks/useScrollReveal';
import { CAREERS } from '../data/siteData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  position: CAREERS[0].title,
  resume: null,
};

export function CareersPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formSectionRef = useRef(null);

  const selectRole = (title) => {
    setForm((prev) => ({ ...prev, position: title }));
    setSubmitted(false);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (!['pdf', 'doc', 'docx'].includes(ext)) {
        setErrors((prev) => ({ ...prev, resume: 'Please upload a PDF, DOC, or DOCX file.' }));
        e.target.value = '';
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, resume: 'Resume must be smaller than 5 MB.' }));
        e.target.value = '';
        return;
      }
    }
    setForm((prev) => ({ ...prev, resume: file }));
    setErrors((prev) => ({ ...prev, resume: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (!/^[+\d][\d\s\-()]*$/.test(form.phone.trim()) || phoneDigits.length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.position) {
      next.position = 'Please select a position.';
    }
    if (!form.resume) {
      next.resume = 'Please attach your resume (PDF, DOC, or DOCX).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        breadcrumb="Careers"
        eyebrow="Open Opportunities"
        title="Build the Future With Us."
        subtitle="Join engineers, designers, and AI builders creating next-generation software with autonomy, mentorship, and craft at the center."
      />

      {/* Open Roles Grid */}
      <section className="section">
        <div className="container">
          <Reveal className="section-header">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Open Roles
            </span>
            <h2 className="section-title">Find Your Craft at Nexora.</h2>
          </Reveal>

          <div className="grid-3">
            {CAREERS.map((job, idx) => (
              <Reveal key={job.id} delay={(idx % 3) + 1}>
                <article className="glass-card job-card">
                  <div className="job-meta">
                    <span className="tag tag-lime">{job.department}</span>
                    <span className="tag">{job.type}</span>
                  </div>
                  <h3 style={{ fontSize: '1.3rem' }}>{job.title}</h3>
                  <p style={{ fontSize: '0.92rem' }}>{job.summary}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <MapPin size={14} /> {job.location}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Briefcase size={14} /> {job.experience}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ marginTop: 'auto', width: 'fit-content' }}
                    onClick={() => selectRole(job.title)}
                  >
                    Apply Now
                    <ArrowDownRight size={15} />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section
        className="section section-alt"
        ref={formSectionRef}
        style={{ scrollMarginTop: 'var(--nav-height)' }}
      >
        <div className="container container-narrow">
          <Reveal className="section-header section-header-center">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Application Form
            </span>
            <h2 className="section-title">Send Us Your Profile.</h2>
          </Reveal>

          {submitted ? (
            <div className="glass-card" style={{ padding: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
              <div className="form-success-card">
                <div className="form-success-icon">
                  <CheckCircle2 size={26} />
                </div>
                <h3>Application Preview Validated</h3>
                <p>
                  Thank you, <strong>{form.fullName}</strong>. Your application for{' '}
                  <strong>{form.position}</strong> with resume{' '}
                  <strong>{form.resume?.name}</strong> passed validation. Because this is a static
                  frontend demo, no file or form data was uploaded to a server.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ width: 'fit-content', marginTop: '0.5rem' }}
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setErrors({});
                    setSubmitted(false);
                  }}
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form
              className="glass-card"
              style={{ padding: 'clamp(1.75rem, 3.5vw, 2.75rem)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="career-name" className="form-label">Full Name *</label>
                  <input
                    id="career-name"
                    name="fullName"
                    type="text"
                    className={`form-control ${errors.fullName ? 'has-error' : ''}`}
                    placeholder="Jordan Taylor"
                    value={form.fullName}
                    onChange={handleChange}
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="career-email" className="form-label">Email *</label>
                  <input
                    id="career-email"
                    name="email"
                    type="email"
                    className={`form-control ${errors.email ? 'has-error' : ''}`}
                    placeholder="jordan@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="career-phone" className="form-label">Phone Number *</label>
                  <input
                    id="career-phone"
                    name="phone"
                    type="tel"
                    className={`form-control ${errors.phone ? 'has-error' : ''}`}
                    placeholder="+1 (415) 555-0182"
                    value={form.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="career-position" className="form-label">Position *</label>
                  <select
                    id="career-position"
                    name="position"
                    className={`form-control ${errors.position ? 'has-error' : ''}`}
                    value={form.position}
                    onChange={handleChange}
                  >
                    {CAREERS.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                  {errors.position && <span className="form-error">{errors.position}</span>}
                </div>

                <div className="form-group form-group-full">
                  <label htmlFor="career-resume" className="form-label">Resume Upload *</label>
                  <label
                    htmlFor="career-resume"
                    className={`upload-zone ${form.resume ? 'has-file' : ''}`}
                  >
                    <input
                      id="career-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                    />
                    {form.resume ? (
                      <>
                        <FileText size={26} style={{ color: 'var(--accent-secondary)' }} />
                        <span style={{ fontWeight: 600 }}>{form.resume.name}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {(form.resume.size / 1024).toFixed(1)} KB · Click to replace
                        </span>
                      </>
                    ) : (
                      <>
                        <UploadCloud size={28} style={{ color: 'var(--color-lime)' }} />
                        <span style={{ fontWeight: 500 }}>Click to upload your resume</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          PDF, DOC, or DOCX · Max 5 MB
                        </span>
                      </>
                    )}
                  </label>
                  {errors.resume && <span className="form-error">{errors.resume}</span>}
                </div>
              </div>

              <div className="demo-notice">
                <Info size={17} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-secondary)' }} />
                <span>
                  <strong>Frontend Demo Mode:</strong> Resume selection and form validation work
                  locally in your browser; connect your ATS or cloud storage backend to receive
                  live submissions.
                </span>
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-full">
                Submit Application
                <Send size={17} />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
