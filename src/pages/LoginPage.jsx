import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Info, ShieldCheck } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { useData } from '../context/DataContext';

export function LoginPage() {
  const { settings } = useData();
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setStatus('validated');
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setResetError('Please enter a valid email address.');
      return;
    }
    setResetError('');
    setResetSent(true);
  };

  return (
    <section className="auth-section">
      <div className="container">
        <div className="auth-shell">
          <div className="auth-brand-panel">
            <BrandMark size={48} />
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Client Portal Preview
            </span>
            <h1 style={{ fontSize: 'var(--text-4xl)' }}>
              Welcome Back to <span className="text-gradient">Nexora.</span>
            </h1>
            <p className="section-subtitle">
              Access your project roadmap, staging builds, AI analytics, and design reviews inside
              the Nexora workspace.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <ShieldCheck size={18} style={{ color: 'var(--color-lime)' }} />
              <span>{settings.tagline}</span>
            </div>
          </div>

          <div className="auth-card">
            {showReset ? (
              <>
                <div>
                  <h2 style={{ fontSize: 'var(--text-2xl)' }}>Reset Password</h2>
                  <p style={{ fontSize: '0.92rem', marginTop: '0.35rem' }}>
                    Enter your email address to preview the password reset workflow.
                  </p>
                </div>

                {resetSent ? (
                  <div className="form-success-card">
                    <div className="form-success-icon">
                      <CheckCircle2 size={24} />
                    </div>
                    <h3>Reset Flow Simulated</h3>
                    <p>
                      A real backend would email a secure reset link to <strong>{resetEmail}</strong>.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleReset} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                    <div className="form-group">
                      <label htmlFor="reset-email" className="form-label">Email Address</label>
                      <input
                        id="reset-email"
                        type="email"
                        className={`form-control ${resetError ? 'has-error' : ''}`}
                        placeholder="you@company.com"
                        value={resetEmail}
                        onChange={(e) => {
                          setResetEmail(e.target.value);
                          if (resetError) setResetError('');
                        }}
                      />
                      {resetError && <span className="form-error">{resetError}</span>}
                    </div>
                    <button type="submit" className="btn btn-primary btn-full">
                      Simulate Reset Link
                    </button>
                  </form>
                )}

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ width: 'fit-content' }}
                  onClick={() => {
                    setShowReset(false);
                    setResetError('');
                    setResetSent(false);
                  }}
                >
                  Back to Login
                </button>
              </>
            ) : status === 'validated' ? (
              <div className="form-success-card">
                <div className="form-success-icon">
                  <CheckCircle2 size={26} />
                </div>
                <h3>Login Form Validated</h3>
                <p>
                  Credentials for <strong>{form.email}</strong> passed frontend validation
                  {form.remember ? ' (Remember Me enabled)' : ''}. Because this is a static frontend
                  site, authentication is not connected to a live server.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  <Link to="/" className="btn btn-primary btn-sm">Return Home</Link>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setStatus(null)}
                  >
                    Try Again
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <h2 style={{ fontSize: 'var(--text-2xl)' }}>Sign In</h2>
                  <p style={{ fontSize: '0.92rem', marginTop: '0.35rem' }}>
                    Enter your account details to continue.
                  </p>
                </div>

                <div className="form-group">
                  <label htmlFor="login-email" className="form-label">Email Address</label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    className={`form-control ${errors.email ? 'has-error' : ''}`}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="login-password" className="form-label">Password</label>
                  <div className="password-wrap">
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      className={`form-control ${errors.password ? 'has-error' : ''}`}
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={handleChange}
                      style={{ paddingRight: '2.8rem' }}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && <span className="form-error">{errors.password}</span>}
                </div>

                <div className="auth-row">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="remember"
                      checked={form.remember}
                      onChange={handleChange}
                    />
                    <span>Remember Me</span>
                  </label>

                  <button
                    type="button"
                    className="auth-link"
                    onClick={() => setShowReset(true)}
                  >
                    Forgot Password?
                  </button>
                </div>

                <div className="demo-notice">
                  <Info size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-secondary)' }} />
                  <span>
                    <strong>Static UI Demo:</strong> Frontend validation only. Ready for OAuth,
                    JWT, or Firebase Auth integration.
                  </span>
                </div>

                <button type="submit" className="btn btn-primary btn-lg btn-full">
                  Login
                  <ArrowRight size={17} />
                </button>

                <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  New to Nexora?{' '}
                  <Link to="/register" className="auth-link">
                    Create Account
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
