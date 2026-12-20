import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useData } from '../../context/DataContext';
import { BrandMark } from '../../components/BrandMark';
import { MediaImage } from '../../components/MediaImage';
import '../../components/admin/AdminLayout.css';

export function AdminLoginPage() {
  const { isAuthenticated, isAuthorizedAdmin, loading, login } = useAdminAuth();
  const { settings } = useData();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const redirectTo =
    typeof from === 'string' && from.startsWith('/admin/') && from !== '/admin/login'
      ? from
      : '/admin/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && isAuthenticated && isAuthorizedAdmin) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const nextErrors = {};

    if (!trimmedEmail) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setAuthError('');
      return;
    }

    setSubmitting(true);
    setAuthError('');
    try {
      const result = await login(trimmedEmail, password);
      if (!result.ok) {
        setAuthError(result.error);
        return;
      }
      navigate(redirectTo, { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-bg-glow admin-bg-glow-1" aria-hidden="true" />
      <div className="admin-bg-glow admin-bg-glow-2" aria-hidden="true" />

      <div className="admin-login-card">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {settings.logo ? (
              <span className="admin-brand-logo-wrap" style={{ width: 42, height: 42 }}>
                <MediaImage src={settings.logo} alt={settings.companyName} variant="logo" />
              </span>
            ) : (
              <BrandMark size={42} />
            )}
            <div>
              <div className="admin-brand-name" style={{ fontSize: '1.1rem' }}>
                {settings.shortName || 'NEXORA'}
              </div>
              <div className="admin-brand-badge">ADMIN CONSOLE</div>
            </div>
          </div>

          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: '#fff', letterSpacing: '-0.03em' }}>
              Admin Sign In
            </h1>
            <p className="admin-muted-text" style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>
              Manage services, team, projects, testimonials, messages, and website settings.
            </p>
          </div>
        </div>

        {authError && (
          <div className="admin-login-error" role="alert">
            <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
          <div className="admin-field">
            <label htmlFor="admin-email" className="admin-label">Email Address</label>
            <div className="admin-input-with-icon">
              <Mail size={16} className="admin-input-icon" />
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                className={`admin-input ${fieldErrors.email ? 'has-error' : ''}`}
                placeholder="Enter admin email"
                value={email}
                disabled={submitting}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                  if (authError) setAuthError('');
                }}
              />
            </div>
            {fieldErrors.email && <span className="admin-field-error">{fieldErrors.email}</span>}
          </div>

          <div className="admin-field">
            <label htmlFor="admin-password" className="admin-label">Password</label>
            <div className="admin-input-with-icon" style={{ position: 'relative' }}>
              <Lock size={16} className="admin-input-icon" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className={`admin-input ${fieldErrors.password ? 'has-error' : ''}`}
                placeholder="Enter admin password"
                value={password}
                disabled={submitting}
                style={{ paddingRight: '2.7rem' }}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
                  if (authError) setAuthError('');
                }}
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((s) => !s)}
                disabled={submitting}
                style={{
                  position: 'absolute',
                  right: '0.7rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#94a3b8',
                  display: 'inline-flex',
                  padding: '0.2rem',
                }}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {fieldErrors.password && <span className="admin-field-error">{fieldErrors.password}</span>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="admin-btn admin-btn-primary"
            style={{ width: '100%', padding: '0.82rem 1.2rem', marginTop: '0.25rem' }}
          >
            {submitting ? 'Signing In...' : 'Sign In to Dashboard'}
            {!submitting && <ArrowRight size={17} />}
          </button>
        </form>

        <div className="admin-notice">
          <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>
            <strong>Protected Access:</strong> Sign in with an authorized administrator account.
            Authentication and access control are enforced by Supabase Auth and Row Level Security.
          </span>
        </div>

        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.84rem',
            color: '#94a3b8',
            width: 'fit-content',
          }}
        >
          <ArrowLeft size={15} />
          Back to public website
        </Link>
      </div>
    </div>
  );
}
