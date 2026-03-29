import { useState } from 'react';
import { MdOutlineNotifications, MdOutlineCheckCircle, MdOutlineDelete } from 'react-icons/md';
import { FiAlertCircle, FiAlertTriangle, FiInfo } from 'react-icons/fi';
import { useToast } from '../components/ToastProvider';

const TYPE_META = {
  HIGH:   { icon: <FiAlertCircle />,    color: 'var(--accent-red)',    bg: 'rgba(239,68,68,0.08)'   },
  MEDIUM: { icon: <FiAlertTriangle />,  color: 'var(--accent-orange)', bg: 'rgba(249,115,22,0.08)'  },
  LOW:    { icon: <FiInfo />,           color: 'var(--accent-green)',  bg: 'rgba(34,197,94,0.08)'   },
};

export default function AlertsPage({ alerts, onAlertsUpdate }) {
  const [filter, setFilter] = useState('ALL');
  const toast = useToast();

  const filtered = filter === 'ALL' ? alerts : filter === 'UNREAD' ? alerts.filter(a => !a.read) : alerts.filter(a => a.type === filter);

  const markRead = (id) => {
    onAlertsUpdate(alerts.map(a => a.id === id ? { ...a, read: true } : a));
    toast('Alert marked as read', 'info');
  };

  const dismiss = (id) => {
    onAlertsUpdate(alerts.filter(a => a.id !== id));
    toast('Alert dismissed', 'info');
  };

  const markAll = () => {
    onAlertsUpdate(alerts.map(a => ({ ...a, read: true })));
    toast('All alerts marked as read', 'success');
  };

  const unread = alerts.filter(a => !a.read).length;

  return (
    <div className="page-body">
      <div className="page-section-title">
        <MdOutlineNotifications /> Alerts & Notifications
        {unread > 0 && <span className="section-badge">{unread} unread</span>}
        <span className="page-section-sub" style={{ marginLeft: 'auto' }}>
          <button className="btn-secondary btn-sm" onClick={markAll}>Mark All Read</button>
        </span>
      </div>

      <div className="alerts-filter-bar">
        {['ALL', 'UNREAD', 'HIGH', 'MEDIUM', 'LOW'].map(f => (
          <button key={f} className={`filter-tab${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="alerts-list">
        {filtered.length === 0 && (
          <div className="empty-state">
            <MdOutlineCheckCircle size={40} style={{ color: 'var(--accent-green)', opacity: 0.5 }} />
            <p>No alerts in this category</p>
          </div>
        )}
        {filtered.map(a => {
          const meta = TYPE_META[a.type] || TYPE_META.LOW;
          return (
            <div key={a.id} className={`alert-card${a.read ? ' read' : ''}`} style={{ '--alert-bg': meta.bg }}>
              <div className="alert-icon-wrap" style={{ color: meta.color }}>{meta.icon}</div>
              <div className="alert-content">
                <div className="alert-title">{a.title}</div>
                <div className="alert-msg">{a.message}</div>
                <div className="alert-time">{a.time}</div>
              </div>
              <div className="alert-actions">
                {!a.read && (
                  <button className="alert-btn" title="Mark as read" onClick={() => markRead(a.id)}>
                    <MdOutlineCheckCircle />
                  </button>
                )}
                <button className="alert-btn alert-btn-danger" title="Dismiss" onClick={() => dismiss(a.id)}>
                  <MdOutlineDelete />
                </button>
              </div>
              {!a.read && <span className="alert-unread-dot" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
