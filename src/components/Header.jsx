import { useState, useRef, useEffect } from 'react';
import { FiBell, FiSettings, FiSun, FiMoon, FiX, FiUser, FiLogOut, FiShield } from 'react-icons/fi';
import { MdOutlineAccountBalance } from 'react-icons/md';
import { useToast } from './ToastProvider';

function useClickOutside(ref, handler) {
  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) handler(); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, [ref, handler]);
}

function NotifPanel({ alerts, onClose, onMarkAll }) {
  const unread = alerts.filter(a => !a.read).length;
  return (
    <div className="dropdown-panel notif-panel">
      <div className="dp-header">
        <span className="dp-title">Notifications</span>
        {unread > 0 && <span className="dp-badge">{unread} new</span>}
        <button className="dp-action" onClick={onMarkAll}>Mark all read</button>
      </div>
      <div className="dp-body">
        {alerts.map(a => (
          <div key={a.id} className={`notif-item${a.read ? '' : ' unread'}`}>
            <span className={`notif-dot dot-${a.type}`} />
            <div className="notif-content">
              <div className="notif-title">{a.title}</div>
              <div className="notif-msg">{a.message}</div>
              <div className="notif-time">{a.time}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="dp-footer">
        <button className="dp-footer-btn" onClick={onClose}>View All Alerts</button>
      </div>
    </div>
  );
}

function SettingsModal({ onClose, darkMode, onToggleDark, settings, onSetting }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title"><FiSettings /> System Settings</span>
          <button className="modal-close" onClick={onClose}><FiX /></button>
        </div>
        <div className="modal-body">
          <div className="settings-section">
            <div className="settings-label">Appearance</div>
            <div className="settings-row">
              <div>
                <div className="settings-row-title">Dark Mode</div>
                <div className="settings-row-sub">Switch to dark theme</div>
              </div>
              <button className={`toggle-btn${darkMode ? ' on' : ''}`} onClick={onToggleDark}>
                <span className="toggle-knob" />
              </button>
            </div>
          </div>
          <div className="settings-section">
            <div className="settings-label">AI Model</div>
            {[
              { key: 'autoRefresh',   title: 'Auto-Refresh Data',       sub: 'Refresh every 30 seconds' },
              { key: 'highRiskAlert', title: 'High Risk Alerts',         sub: 'Notify on new high-risk customers' },
              { key: 'emailDigest',   title: 'Daily Email Digest',       sub: 'Send summary to admin email' },
            ].map(({ key, title, sub }) => (
              <div className="settings-row" key={key}>
                <div>
                  <div className="settings-row-title">{title}</div>
                  <div className="settings-row-sub">{sub}</div>
                </div>
                <button className={`toggle-btn${settings[key] ? ' on' : ''}`} onClick={() => onSetting(key)}>
                  <span className="toggle-knob" />
                </button>
              </div>
            ))}
          </div>
          <div className="settings-section">
            <div className="settings-label">Risk Thresholds</div>
            <div className="threshold-row">
              <span>High Risk ≥</span>
              <input type="number" defaultValue={70} min={50} max={95} className="threshold-input" /> %
            </div>
            <div className="threshold-row">
              <span>Medium Risk ≥</span>
              <input type="number" defaultValue={40} min={20} max={69} className="threshold-input" /> %
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={onClose}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

function ProfileDropdown({ onClose }) {
  const toast = useToast();
  return (
    <div className="dropdown-panel profile-panel">
      <div className="profile-top">
        <div className="profile-avatar-lg">AD</div>
        <div>
          <div className="profile-name">Admin User</div>
          <div className="profile-role">Risk Analyst · Union Bank</div>
        </div>
      </div>
      <div className="dp-divider" />
      {[
        { icon: <FiUser />,    label: 'My Profile',    action: () => { toast('Profile page coming soon', 'info'); onClose(); } },
        { icon: <FiShield />,  label: 'Security',      action: () => { toast('Security settings opened', 'info'); onClose(); } },
        { icon: <FiLogOut />,  label: 'Sign Out',      action: () => { toast('Signed out successfully', 'success'); onClose(); } },
      ].map(({ icon, label, action }) => (
        <div key={label} className="profile-item" onClick={action}>
          {icon} {label}
        </div>
      ))}
    </div>
  );
}

export default function Header({ darkMode, onToggleDark, alerts, onAlertsUpdate, onNavigate }) {
  const [showNotif,    setShowNotif]    = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showProfile,  setShowProfile]  = useState(false);
  const [settings, setSettings] = useState({ autoRefresh: true, highRiskAlert: true, emailDigest: false });
  const toast = useToast();

  const notifRef   = useRef();
  const profileRef = useRef();
  useClickOutside(notifRef,   () => setShowNotif(false));
  useClickOutside(profileRef, () => setShowProfile(false));

  const unread = alerts.filter(a => !a.read).length;

  const markAll = () => {
    onAlertsUpdate(alerts.map(a => ({ ...a, read: true })));
    toast('All notifications marked as read', 'success');
  };

  const toggleSetting = (key) => {
    setSettings(p => {
      const next = { ...p, [key]: !p[key] };
      toast(`${key === 'autoRefresh' ? 'Auto-refresh' : key === 'highRiskAlert' ? 'High risk alerts' : 'Email digest'} ${next[key] ? 'enabled' : 'disabled'}`, next[key] ? 'success' : 'info');
      return next;
    });
  };

  return (
    <>
      <header className="header">
        <div className="header-left">
          <MdOutlineAccountBalance className="header-logo" />
          <div>
            <div className="header-title">Predictive Customer Outreach Dashboard</div>
            <div className="header-subtitle">AI-Powered Churn Risk Intelligence · Union Bank</div>
          </div>
        </div>
        <div className="header-right">
          <button className="header-btn" title="Toggle Dark Mode" onClick={() => { onToggleDark(); toast(`${darkMode ? 'Light' : 'Dark'} mode activated`, 'info'); }}>
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>

          <div ref={notifRef} style={{ position: 'relative' }}>
            <button className="header-btn" title="Notifications" onClick={() => { setShowNotif(p => !p); setShowProfile(false); }}>
              <FiBell />
              {unread > 0 && <span className="notif-badge">{unread > 9 ? '9+' : unread}</span>}
            </button>
            {showNotif && (
              <NotifPanel
                alerts={alerts}
                onClose={() => { setShowNotif(false); onNavigate('Alerts'); }}
                onMarkAll={markAll}
              />
            )}
          </div>

          <button className="header-btn" title="Settings" onClick={() => setShowSettings(true)}>
            <FiSettings />
          </button>

          <div ref={profileRef} style={{ position: 'relative' }}>
            <div className="avatar" title="Admin User" onClick={() => { setShowProfile(p => !p); setShowNotif(false); }}>AD</div>
            {showProfile && <ProfileDropdown onClose={() => setShowProfile(false)} />}
          </div>
        </div>
      </header>

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          darkMode={darkMode}
          onToggleDark={() => { onToggleDark(); toast(`${darkMode ? 'Light' : 'Dark'} mode activated`, 'info'); }}
          settings={settings}
          onSetting={toggleSetting}
        />
      )}
    </>
  );
}
