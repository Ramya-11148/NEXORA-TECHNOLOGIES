import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useData } from '../context/DataContext';
import { BrandMark } from './BrandMark';
import { MediaImage } from './MediaImage';
import { MagneticButton } from './MagneticButton';
import './Navbar.css';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
];

const EXPLORE_LINKS = [
  { to: '/process', label: 'Our Process' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/team', label: 'Our Team' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/careers', label: 'Careers' },
  { to: '/faq', label: 'FAQ' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { settings } = useData();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isExploreActive = EXPLORE_LINKS.some((item) => item.to === location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="navbar-brand" aria-label={`${settings.companyName} Home`}>
            {settings.logo ? (
              <span style={{ width: 36, height: 36, borderRadius: 10, overflow: 'hidden', display: 'inline-flex', flexShrink: 0 }}>
                <MediaImage src={settings.logo} alt={settings.companyName} variant="logo" />
              </span>
            ) : (
              <BrandMark size={36} />
            )}
            <span className="navbar-brand-text">
              <span className="navbar-brand-name">{settings.shortName || 'NEXORA'}</span>
              <span className="navbar-brand-sub">TECHNOLOGIES</span>
            </span>
          </Link>

          <nav className="navbar-links" aria-label="Main navigation">
            {PRIMARY_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}

            <div
              className={`nav-dropdown ${dropdownOpen ? 'is-open' : ''}`}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={`nav-link ${isExploreActive ? 'is-active' : ''}`}
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((o) => !o)}
              >
                Company
                <ChevronDown size={15} />
              </button>
              <div className="nav-dropdown-menu" role="menu">
                {EXPLORE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={({ isActive }) =>
                      `nav-dropdown-item ${isActive ? 'is-active' : ''}`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={14} />
                  </NavLink>
                ))}
              </div>
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              Contact
            </NavLink>
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="navbar-desktop-cta">
              <NavLink
                to="/login"
                className={({ isActive }) => `btn btn-ghost btn-sm ${isActive ? 'text-accent' : ''}`}
              >
                Login
              </NavLink>
              <MagneticButton to="/contact" className="btn btn-primary btn-sm">
                Start a Project
                <ArrowUpRight size={15} />
              </MagneticButton>
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-drawer-header">
          <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
            <BrandMark size={34} />
            <span className="navbar-brand-text">
              <span className="navbar-brand-name">NEXORA</span>
              <span className="navbar-brand-sub">TECHNOLOGIES</span>
            </span>
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            style={{ display: 'inline-flex' }}
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div>
          <div className="mobile-nav-group-label">Core</div>
          <nav className="mobile-nav-list" aria-label="Mobile navigation">
            {[...PRIMARY_LINKS, { to: '/contact', label: 'Contact' }].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
                <ArrowUpRight size={18} />
              </NavLink>
            ))}
          </nav>

          <div className="mobile-nav-group-label">Explore</div>
          <nav className="mobile-nav-list" aria-label="Explore links">
            {EXPLORE_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
                <ArrowUpRight size={18} />
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mobile-drawer-actions">
          <Link to="/login" className="btn btn-secondary btn-full">
            Login
          </Link>
          <Link to="/register" className="btn btn-primary btn-full">
            Register
          </Link>
        </div>
      </div>
    </>
  );
}
