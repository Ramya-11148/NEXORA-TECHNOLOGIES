import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useData } from '../../context/DataContext';
import { BrandMark } from '../BrandMark';
import { MediaImage } from '../MediaImage';
import './AdminLayout.css';

const ToastContext = createContext({
  notify: () => {},
});

export function useAdminToast() {
  return useContext(ToastContext);
}

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/services', label: 'Manage Services', icon: Briefcase },
  { to: '/admin/team', label: 'Manage Team', icon: Users },
  { to: '/admin/projects', label: 'Manage Projects', icon: FolderKanban },
  { to: '/admin/testimonials', label: 'Manage Testimonials', icon: MessageSquareQuote },
  { to: '/admin/messages', label: 'Manage Messages', icon: Mail, showUnread: true },
  { to: '/admin/settings', label: 'Website Settings', icon: Settings },
];

export function AdminLayout({ title, subtitle, actions, children }) {
  const { adminUser, logout } = useAdminAuth();
  const { settings, messages } = useData();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const unreadCount = messages.filter((m) => !m.read).length;

  const notify = useCallback((message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <ToastContext.Provider value={{ notify }}>
      <div className={`admin-shell ${collapsed ? 'is-collapsed' : ''}`}>
        <div className="admin-bg-glow admin-bg-glow-1" aria-hidden="true" />
        <div className="admin-bg-glow admin-bg-glow-2" aria-hidden="true" />

        {/* Mobile Overlay */}
        <div
          className={`admin-mobile-overlay ${mobileOpen ? 'is-open' : ''}`}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        {/* Sidebar */}
        <aside className={`admin-sidebar ${mobileOpen ? 'is-open' : ''}`} aria-label="Admin navigation">
          <div className="admin-sidebar-header">
            <Link to="/admin/dashboard" className="admin-brand" onClick={() => setMobileOpen(false)}>
              {settings.logo ? (
                <span className="admin-brand-logo-wrap">
                  <MediaImage src={settings.logo} alt={settings.companyName} variant="logo" />
                </span>
              ) : (
                <BrandMark size={34} />
              )}
              <span className="admin-brand-text">
                <span className="admin-brand-name">{settings.shortName || 'NEXORA'}</span>
                <span className="admin-brand-badge">ADMIN CONSOLE</span>
              </span>
            </Link>

            <button
              type="button"
              className="admin-icon-btn admin-mobile-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="admin-nav">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `admin-nav-item ${isActive ? 'is-active' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <span className="admin-nav-icon">
                    <Icon size={18} />
                  </span>
                  <span className="admin-nav-label">{item.label}</span>
                  {item.showUnread && unreadCount > 0 && (
                    <span className="admin-nav-badge">{unreadCount}</span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="admin-sidebar-footer">
            <Link to="/" className="admin-nav-item admin-nav-external" title={collapsed ? 'View Website' : undefined}>
              <span className="admin-nav-icon">
                <ExternalLink size={17} />
              </span>
              <span className="admin-nav-label">View Website</span>
            </Link>

            <button
              type="button"
              className="admin-nav-item admin-nav-logout"
              onClick={handleLogout}
              title={collapsed ? 'Logout' : undefined}
            >
              <span className="admin-nav-icon">
                <LogOut size={17} />
              </span>
              <span className="admin-nav-label">Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="admin-main">
          <header className="admin-topbar">
            <div className="admin-topbar-left">
              <button
                type="button"
                className="admin-icon-btn admin-mobile-trigger"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={19} />
              </button>
              <button
                type="button"
                className="admin-icon-btn admin-collapse-trigger"
                onClick={() => setCollapsed((c) => !c)}
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
              </button>

              <div className="admin-topbar-title-wrap">
                <h1 className="admin-topbar-title">{title}</h1>
                {subtitle && <p className="admin-topbar-sub">{subtitle}</p>}
              </div>
            </div>

            <div className="admin-topbar-right">
              {actions}
              <div className="admin-user-chip">
                <div className="admin-user-avatar">
                  {(adminUser?.displayName || 'NA').slice(0, 2).toUpperCase()}
                </div>
                <div className="admin-user-meta">
                  <span className="admin-user-name">{adminUser?.displayName || 'Admin'}</span>
                  <span className="admin-user-role">{adminUser?.role || 'Authorized Admin'}</span>
                </div>
              </div>
            </div>
          </header>

          <main className="admin-content">{children}</main>
        </div>

        {/* Toast Stack */}
        <div className="admin-toast-stack" aria-live="polite">
          {toasts.map((toast) => (
            <div key={toast.id} className={`admin-toast is-${toast.type}`}>
              {toast.type === 'error' ? <ShieldAlert size={17} /> : <CheckCircle2 size={17} />}
              <span>{toast.message}</span>
            </div>
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
}
