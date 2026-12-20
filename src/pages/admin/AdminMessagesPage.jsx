import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCheck,
  Eye,
  Info,
  Mail,
  Phone,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { AdminLayout, useAdminToast } from '../../components/admin/AdminLayout';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { useData } from '../../context/DataContext';

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function MessagesContent() {
  const { messages, toggleMessageRead, deleteMessage } = useData();
  const { notify } = useAdminToast();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    if (!selected || confirmDelete) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, confirmDelete]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((m) => {
      const matchesFilter =
        filter === 'All' ||
        (filter === 'Unread' && !m.read) ||
        (filter === 'Read' && m.read);
      const matchesSearch =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        (m.subject || '').toLowerCase().includes(q) ||
        (m.message || '').toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [messages, search, filter]);

  const openMessage = (msg) => {
    setSelected(msg);
    if (!msg.read) {
      toggleMessageRead(msg.id, true);
    }
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    deleteMessage(confirmDelete.id);
    if (selected?.id === confirmDelete.id) setSelected(null);
    notify(`Deleted message from "${confirmDelete.fullName}"`);
    setConfirmDelete(null);
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <>
      <div className="admin-notice is-warning">
        <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>
          <strong>Browser-Only Demo Storage:</strong> Contact form submissions are stored only in
          this browser&apos;s LocalStorage and are not sent to or shared with any backend server.
          Submit the public Contact form in this browser to see it appear here immediately.
        </span>
      </div>

      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="admin-search-icon" />
            <input
              type="text"
              className="admin-search-input"
              placeholder="Search messages by name, email, or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="admin-filter-pills">
            {['All', 'Unread', 'Read'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`admin-filter-pill ${filter === tab ? 'is-active' : ''}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
                {tab === 'Unread' && unreadCount > 0 ? ` (${unreadCount})` : ''}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div className="admin-empty-state">
            <Mail size={30} />
            <p>No contact messages match your filter.</p>
          </div>
        ) : (
          <div className="admin-table-wrap" style={{ border: 'none', borderRadius: 0 }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Sender</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((msg) => (
                  <tr key={msg.id} className={!msg.read ? 'is-unread' : ''}>
                    <td>
                      <div className="admin-cell-title">{msg.fullName}</div>
                      <div className="admin-cell-sub">{msg.email}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: msg.read ? 400 : 600, color: msg.read ? '#cbd5e1' : '#fff' }}>
                        {msg.subject}
                      </div>
                      <div className="admin-cell-sub" style={{ maxWidth: 320 }}>
                        {msg.message.length > 72 ? `${msg.message.slice(0, 72)}...` : msg.message}
                      </div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap', fontSize: '0.8rem' }}>
                      {formatDate(msg.createdAt)}
                    </td>
                    <td>
                      <span className={`admin-badge ${msg.read ? 'is-muted' : 'is-cyan'}`}>
                        {msg.read ? 'Read' : 'Unread'}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions-cell">
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => openMessage(msg)}
                          aria-label={`View message from ${msg.fullName}`}
                          title="View message"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => {
                            toggleMessageRead(msg.id);
                            notify(msg.read ? 'Marked as unread' : 'Marked as read');
                          }}
                          aria-label={msg.read ? 'Mark as unread' : 'Mark as read'}
                          title={msg.read ? 'Mark as unread' : 'Mark as read'}
                        >
                          {msg.read ? <Check size={15} /> : <CheckCheck size={15} />}
                        </button>
                        <button
                          type="button"
                          className="admin-icon-btn is-danger"
                          onClick={() => setConfirmDelete(msg)}
                          aria-label={`Delete message from ${msg.fullName}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <h3>{selected.subject}</h3>
                <div className="admin-cell-sub" style={{ marginTop: '0.2rem' }}>
                  {formatDate(selected.createdAt)}
                </div>
              </div>
              <button type="button" className="admin-icon-btn" onClick={() => setSelected(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="admin-modal-body">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.88rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#fff' }}>
                  <Mail size={15} style={{ color: '#22d3ee' }} />
                  {selected.fullName} ({selected.email})
                </span>
                {selected.phone && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#cbd5e1' }}>
                    <Phone size={15} style={{ color: '#a855f7' }} />
                    {selected.phone}
                  </span>
                )}
              </div>

              <div
                style={{
                  padding: '1.15rem',
                  borderRadius: '12px',
                  background: 'rgba(5,8,20,0.65)',
                  border: '1px solid rgba(148,163,214,0.16)',
                  color: '#e2e8f0',
                  lineHeight: 1.7,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {selected.message}
              </div>
            </div>
            <div className="admin-modal-footer">
              <button
                type="button"
                className="admin-btn admin-btn-danger admin-btn-sm"
                onClick={() => setConfirmDelete(selected)}
              >
                <Trash2 size={14} />
                Delete
              </button>
              <button type="button" className="admin-btn admin-btn-primary" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete Message"
        message={`Are you sure you want to delete the message from "${confirmDelete?.fullName}"?`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </>
  );
}

export function AdminMessagesPage() {
  return (
    <AdminLayout
      title="Manage Messages"
      subtitle="Inspect, mark as read, search, or remove contact form submissions"
    >
      <MessagesContent />
    </AdminLayout>
  );
}
