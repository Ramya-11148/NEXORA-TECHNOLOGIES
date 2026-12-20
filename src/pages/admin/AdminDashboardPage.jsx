import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Briefcase,
  FolderKanban,
  Info,
  Mail,
  MessageSquareQuote,
  Users,
} from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useData } from '../../context/DataContext';

function AnimatedStatValue({ target }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 620;
    let raf;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return <span className="admin-stat-value">{value}</span>;
}

function formatRelativeTime(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function AdminDashboardPage() {
  const { services, team, projects, testimonials, messages, activities } = useData();

  const enabledServices = services.filter((s) => s.enabled !== false).length;
  const unreadMessages = messages.filter((m) => !m.read).length;

  const stats = [
    {
      label: 'Total Services',
      value: services.length,
      meta: `${enabledServices} active on public site`,
      icon: Briefcase,
      tone: 'purple',
      to: '/admin/services',
    },
    {
      label: 'Team Members',
      value: team.length,
      meta: `${new Set(team.map((m) => m.department)).size} departments`,
      icon: Users,
      tone: 'cyan',
      to: '/admin/team',
    },
    {
      label: 'Total Projects',
      value: projects.length,
      meta: `${new Set(projects.map((p) => p.category)).size} categories`,
      icon: FolderKanban,
      tone: 'emerald',
      to: '/admin/projects',
    },
    {
      label: 'Testimonials',
      value: testimonials.length,
      meta: `${unreadMessages} unread contact message${unreadMessages === 1 ? '' : 's'}`,
      icon: MessageSquareQuote,
      tone: 'amber',
      to: '/admin/testimonials',
    },
  ];

  // Bar chart values
  const chartItems = [
    { label: 'Services', count: services.length },
    { label: 'Team', count: team.length },
    { label: 'Projects', count: projects.length },
    { label: 'Reviews', count: testimonials.length },
    { label: 'Messages', count: messages.length },
  ];
  const maxBar = Math.max(...chartItems.map((i) => i.count), 1);

  // Project category donut chart
  const categoryCounts = projects.reduce((acc, p) => {
    const key = p.category || 'Other';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  const palette = ['#a855f7', '#22d3ee', '#34d399', '#fbbf24', '#f472b6', '#60a5fa'];
  const categoryEntries = Object.entries(categoryCounts);
  const totalProjects = Math.max(projects.length, 1);
  let cumulative = 0;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;

  return (
    <AdminLayout
      title="Dashboard Overview"
      subtitle="Live summary of your website content and demo LocalStorage state"
      actions={
        <Link to="/admin/projects" className="admin-btn admin-btn-primary admin-btn-sm">
          Add Content
          <ArrowRight size={15} />
        </Link>
      }
    >
      {/* Animated Stat Cards */}
      <div className="admin-stats-grid">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to={stat.to}
              className={`admin-stat-card tone-${stat.tone}`}
              style={{ animationDelay: `${idx * 65}ms` }}
            >
              <div className="admin-stat-top">
                <span className="admin-stat-label">{stat.label}</span>
                <span className="admin-stat-icon">
                  <Icon size={18} />
                </span>
              </div>
              <AnimatedStatValue target={stat.value} />
              <span className="admin-stat-meta">{stat.meta}</span>
            </Link>
          );
        })}
      </div>

      {/* Visual Summary Charts */}
      <div className="admin-grid-asymmetric">
        <section className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Content Distribution</h2>
            <span className="admin-badge is-cyan">Live Sync</span>
          </div>
          <div className="admin-bar-chart" role="img" aria-label="Content count bar chart">
            {chartItems.map((item) => {
              const pct = Math.max((item.count / maxBar) * 100, item.count > 0 ? 14 : 4);
              return (
                <div key={item.label} className="admin-bar-col">
                  <span className="admin-bar-value">{item.count}</span>
                  <div className="admin-bar-track">
                    <div className="admin-bar-fill" style={{ height: `${pct}%` }} />
                  </div>
                  <span className="admin-bar-label">{item.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Projects by Category</h2>
            <span className="admin-badge is-purple">{projects.length} total</span>
          </div>
          <div className="admin-donut-wrap">
            <svg width="128" height="128" viewBox="0 0 120 120" aria-label="Projects donut chart">
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="rgba(148, 163, 214, 0.12)"
                strokeWidth="14"
              />
              {categoryEntries.map(([cat, count], i) => {
                const dash = (count / totalProjects) * circumference;
                const offset = -cumulative;
                cumulative += dash;
                return (
                  <circle
                    key={cat}
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke={palette[i % palette.length]}
                    strokeWidth="14"
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    strokeDashoffset={offset}
                    transform="rotate(-90 60 60)"
                  />
                );
              })}
              <text
                x="60"
                y="58"
                textAnchor="middle"
                fill="#fff"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="20"
                fontWeight="700"
              >
                {projects.length}
              </text>
              <text
                x="60"
                y="74"
                textAnchor="middle"
                fill="#7f8fb2"
                fontSize="9"
                letterSpacing="1"
              >
                PROJECTS
              </text>
            </svg>

            <div className="admin-legend">
              {categoryEntries.length === 0 ? (
                <span className="admin-helper">No projects yet.</span>
              ) : (
                categoryEntries.map(([cat, count], i) => (
                  <div key={cat} className="admin-legend-row">
                    <span>
                      <span
                        className="admin-legend-dot"
                        style={{ background: palette[i % palette.length] }}
                      />
                      {cat}
                    </span>
                    <strong style={{ color: '#fff' }}>{count}</strong>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Recent Activities & Messages */}
      <div className="admin-grid-2">
        <section className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">
              <Activity size={17} style={{ color: '#22d3ee' }} />
              Recent Activities
            </h2>
            <span className="admin-helper">{activities.length} logged</span>
          </div>
          <div className="admin-activity-list">
            {activities.slice(0, 6).map((item) => (
              <div key={item.id} className="admin-activity-item">
                <span className="admin-activity-dot" aria-hidden="true" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span className="admin-cell-title" style={{ fontSize: '0.88rem' }}>{item.action}</span>
                    <span className="admin-helper">{formatRelativeTime(item.timestamp)}</span>
                  </div>
                  <p className="admin-cell-sub">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">
              <Mail size={17} style={{ color: '#a855f7' }} />
              Recent Contact Messages
            </h2>
            <Link to="/admin/messages" className="admin-btn admin-btn-secondary admin-btn-sm">
              View All
            </Link>
          </div>
          <div className="admin-activity-list">
            {messages.length === 0 ? (
              <div className="admin-empty-state" style={{ padding: '2rem 1rem' }}>
                <Mail size={26} />
                <p>No contact messages yet.</p>
              </div>
            ) : (
              messages.slice(0, 5).map((msg) => (
                <Link
                  key={msg.id}
                  to="/admin/messages"
                  className="admin-activity-item"
                  style={{
                    borderColor: msg.read ? 'rgba(148,163,214,0.1)' : 'rgba(34,211,238,0.35)',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span className="admin-cell-title" style={{ fontSize: '0.88rem' }}>{msg.fullName}</span>
                      {!msg.read && <span className="admin-badge is-cyan">New</span>}
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#cbd5e1', marginTop: '0.15rem' }}>{msg.subject}</p>
                    <span className="admin-cell-sub">
                      {msg.email} · {formatRelativeTime(msg.createdAt)}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>
      </div>

      <div className="admin-notice">
        <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>
          <strong>Demo Persistence:</strong> All changes made here save to browser LocalStorage and
          reflect immediately on the public site in this browser (and across tabs). Uploaded images
          are stored as blobs in IndexedDB rather than large base64 strings.
        </span>
      </div>
    </AdminLayout>
  );
}
