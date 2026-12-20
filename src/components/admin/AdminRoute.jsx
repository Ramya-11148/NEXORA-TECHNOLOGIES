import { Navigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import '../../components/admin/AdminLayout.css';

export function AdminRoute({ children }) {
  const { isAuthenticated, isAuthorizedAdmin, loading } = useAdminAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="admin-login-page" role="status" aria-live="polite">
        <div className="admin-bg-glow admin-bg-glow-1" aria-hidden="true" />
        <div className="admin-bg-glow admin-bg-glow-2" aria-hidden="true" />
        <div
          className="admin-login-card"
          style={{ maxWidth: 360, alignItems: 'center', textAlign: 'center', padding: '2rem' }}
        >
          <div className="admin-brand-badge">VERIFYING SESSION</div>
          <p className="admin-muted-text" style={{ fontSize: '0.9rem' }}>
            Checking Supabase authentication and admin authorization...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAuthorizedAdmin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
