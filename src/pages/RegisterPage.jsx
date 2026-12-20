import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Info, ShieldCheck } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { useData } from '../context/DataContext';

const INITIAL_STATE = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

export function RegisterPage() {
  const { settings } = useData();
  const [form, setForm] = useState(INITIAL_STATE);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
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
    if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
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
    <section className="auth-section">
      <div className="container">
        <div className="auth-shell">
          <div className="auth-brand-panel">
            <BrandMark size={48} />
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Create Account
            </span>
            <h1 style={{ fontSize: 'var(--text-4xl)' }}>
              Step Into <span className="text-gradient">Tomorrow.</span>
            </h1>
            <p className="section-subtitle">
              Create a Nexora profile preview to explore client onboarding, project tracking, and
              future collaboration features.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <ShieldCheck size={18} style={{ color: 'var(--color-lime)' }} />
              <span>{settings.tagline}</span>
            </div>
          </div>

          <div className="auth-card">
            {submitted ? (
              <div className="form-success-card">
                <div className="form-success-icon">
                  <CheckCircle2 size={26} />
                </div>
                <h3>Registration Validated</h3>
                <p>
                  Welcome, <strong>{form.fullName}</strong>. Your account details for{' '}
                  <strong>{form.email}</strong> passed frontend validation. Because this is a
                  static frontend demonstration, no account was stored on a backend server.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  <Link to="/login" className="btn btn-primary btn-sm">Go to Login</Link>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setForm(INITIAL_STATE);
                      setErrors({});
                      setSubmitted(false);
                    }}
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div>
                  <h2 style={{ fontSize: 'var(--text-2xl)' }}>Register</h2>
                  <p style={{ fontSize: '0.92rem', marginTop: '0.35rem' }}>
                    Fill in your details to create your account preview.
                  </p>
                </div>

                <div className="form-group">
                  <label htmlFor="reg-fullName" className="form-label">Full Name</label>
                  <input
                    id="reg-fullName"
                    name="fullName"
                    type="text"
                    className={`form-control ${errors.fullName ? 'has-error' : ''}`}
                    placeholder="Alex Morgan"
                    value={form.fullName}
                    onChange={handleChange}
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="reg-email" className="form-label">Email Address</label>
                    <input
                      id="reg-email"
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
                    <label htmlFor="reg-phone" className="form-label">Phone Number</label>
                    <input
                      id="reg-phone"
                      name="phone"
                      type="tel"
                      className={`form-control ${errors.phone ? 'has-error' : ''}`}
                      placeholder="+1 (415) 555-0199"
                      value={form.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="reg-password" className="form-label">Password</label>
                    <div className="password-wrap">
                      <input
                        id="reg-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        className={`form-control ${errors.password ? 'has-error' : ''}`}
                        placeholder="Min 8 characters"
                        value={form.password}
                        onChange={handleChange}
                        style={{ paddingRight: '2.6rem' }}
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                    {errors.password && <span className="form-error">{errors.password}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="reg-confirm" className="form-label">Confirm Password</label>
                    <input
                      id="reg-confirm"
                      name="confirmPassword"
                      type={showPassword ? 'text' : 'password'}
                      className={`form-control ${errors.confirmPassword ? 'has-error' : ''}`}
                      placeholder="Repeat password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                    />
                    {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
                  </div>
                </div>

                <div className="demo-notice">
                  <Info size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-secondary)' }} />
                  <span>
                    <strong>Static UI Demo:</strong> Client-side validation is active; no personal
                    data or credentials are transmitted.
                  </span>
                </div>

                <button type="submit" className="btn btn-primary btn-lg btn-full">
                  Register
                  <ArrowRight size={17} />
                </button>

                <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Already have an account?{' '}
                  <Link to="/login" className="auth-link">
                    Login
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
