import { useState } from 'react';
import { CheckCircle2, Info, Send } from 'lucide-react';
import { useData } from '../context/DataContext';
import './ContactForm.css';

const INITIAL_STATE = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function ContactForm() {
  const { addMessage } = useData();
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (form.phone.trim() && (!/^[+\d][\d\s\-()]*$/.test(form.phone.trim()) || phoneDigits.length < 7)) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.subject.trim()) {
      next.subject = 'Please provide a subject for your inquiry.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please share at least 15 characters about your project.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const result = addMessage(form);
    if (!result.ok) {
      setErrors({ message: result.error });
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form-card">
        <div className="form-success-card">
          <div className="form-success-icon">
            <CheckCircle2 size={26} />
          </div>
          <h3>Message Saved in Demo Inbox</h3>
          <p>
            Thank you, <strong>{form.fullName}</strong>. Your message regarding{' '}
            <strong>&ldquo;{form.subject}&rdquo;</strong> has been saved in this browser&apos;s
            LocalStorage and is visible in the Admin Panel messages inbox. No data was sent to a
            remote server.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ width: 'fit-content', marginTop: '0.5rem' }}
            onClick={() => {
              setForm(INITIAL_STATE);
              setErrors({});
              setSubmitted(false);
            }}
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
      <div>
        <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.4rem' }}>
          Tell Us About Your Project
        </h3>
        <p style={{ fontSize: '0.92rem' }}>
          Share your goals, timeline, or product concept and we will map the next step.
        </p>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="contact-fullName" className="form-label">Full Name *</label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            className={`form-control ${errors.fullName ? 'has-error' : ''}`}
            placeholder="Alex Morgan"
            value={form.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <span className="form-error">{errors.fullName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="contact-email" className="form-label">Email Address *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className={`form-control ${errors.email ? 'has-error' : ''}`}
            placeholder="alex@company.com"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="contact-phone" className="form-label">Phone Number</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            className={`form-control ${errors.phone ? 'has-error' : ''}`}
            placeholder="+1 (415) 555-0148"
            value={form.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="contact-subject" className="form-label">Subject *</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            className={`form-control ${errors.subject ? 'has-error' : ''}`}
            placeholder="Mobile App / AI Automation"
            value={form.subject}
            onChange={handleChange}
          />
          {errors.subject && <span className="form-error">{errors.subject}</span>}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="contact-message" className="form-label">Message *</label>
          <textarea
            id="contact-message"
            name="message"
            className={`form-control ${errors.message ? 'has-error' : ''}`}
            placeholder="Tell us about your vision, key features, and target launch window..."
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && <span className="form-error">{errors.message}</span>}
        </div>
      </div>

      <div className="demo-notice">
        <Info size={17} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-secondary)' }} />
        <span>
          <strong>Frontend Demo Mode:</strong> Form validation is active, and submission is
          simulated locally—ready to connect to your email or CRM API.
        </span>
      </div>

      <button type="submit" className="btn btn-primary btn-lg btn-full">
        Send Message
        <Send size={17} />
      </button>
    </form>
  );
}
