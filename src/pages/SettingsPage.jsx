import { useState } from 'react';
import { MdOutlineSettings, MdOutlinePerson, MdOutlineSecurity, MdOutlineNotifications, MdOutlineStorage } from 'react-icons/md';
import { FiSave, FiRefreshCw } from 'react-icons/fi';
import { useToast } from '../components/ToastProvider';

function Toggle({ value, onChange }) {
  return (
    <button className={`toggle-btn${value ? ' on' : ''}`} onClick={() => onChange(!value)}>
      <span className="toggle-knob" />
    </button>
  );
}

function Section({ icon, title, children }) {
  return (
    <div className="settings-card">
      <div className="settings-card-header">{icon} {title}</div>
      <div className="settings-card-body">{children}</div>
    </div>
  );
}

export default function SettingsPage({ darkMode, onToggleDark }) {
  const toast = useToast();
  const [profile, setProfile] = useState({ name: 'Admin User', email: 'admin@unionbank.com', role: 'Risk Analyst' });
  const [notif,   setNotif]   = useState({ highRisk: true, mediumRisk: false, dailyDigest: true, smsAlerts: false });
  const [model,   setModel]   = useState({ autoRefresh: true, threshold: 70, medThreshold: 40, modelVersion: 'v2.4.1' });
  const [data,    setData]    = useState({ retentionDays: 90, exportFormat: 'CSV', autoBackup: true });

  const save = () => toast('Settings saved successfully', 'success');
  const reset = () => { toast('Settings reset to defaults', 'info'); };

  return (
    <div className="page-body">
      <div className="page-section-title">
        <MdOutlineSettings /> System Settings
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn-secondary btn-sm" onClick={reset}><FiRefreshCw /> Reset</button>
          <button className="btn-primary btn-sm" onClick={save}><FiSave /> Save Changes</button>
        </div>
      </div>

      <div className="settings-grid">
        <Section icon={<MdOutlinePerson />} title="Profile">
          {['name', 'email', 'role'].map(k => (
            <div className="settings-field" key={k}>
              <label className="field-label">{k.charAt(0).toUpperCase() + k.slice(1)}</label>
              <input
                className="field-input"
                value={profile[k]}
                onChange={e => setProfile(p => ({ ...p, [k]: e.target.value }))}
              />
            </div>
          ))}
        </Section>

        <Section icon={<MdOutlineNotifications />} title="Notifications">
          {[
            { key: 'highRisk',     label: 'High Risk Alerts',    sub: 'Notify when customer risk ≥ 70%' },
            { key: 'mediumRisk',   label: 'Medium Risk Alerts',  sub: 'Notify when customer risk ≥ 40%' },
            { key: 'dailyDigest',  label: 'Daily Email Digest',  sub: 'Summary email every morning'      },
            { key: 'smsAlerts',    label: 'SMS Alerts',          sub: 'Critical alerts via SMS'          },
          ].map(({ key, label, sub }) => (
            <div className="settings-row" key={key}>
              <div><div className="settings-row-title">{label}</div><div className="settings-row-sub">{sub}</div></div>
              <Toggle value={notif[key]} onChange={v => { setNotif(p => ({ ...p, [key]: v })); toast(`${label} ${v ? 'enabled' : 'disabled'}`, v ? 'success' : 'info'); }} />
            </div>
          ))}
        </Section>

        <Section icon={<MdOutlineStorage />} title="AI Model Configuration">
          <div className="settings-row">
            <div><div className="settings-row-title">Auto-Refresh Data</div><div className="settings-row-sub">Refresh every 30 seconds</div></div>
            <Toggle value={model.autoRefresh} onChange={v => { setModel(p => ({ ...p, autoRefresh: v })); toast(`Auto-refresh ${v ? 'on' : 'off'}`, 'info'); }} />
          </div>
          <div className="settings-field">
            <label className="field-label">High Risk Threshold (%)</label>
            <input type="range" min={50} max={95} value={model.threshold}
              onChange={e => setModel(p => ({ ...p, threshold: +e.target.value }))}
              className="range-input" />
            <span className="range-val">{model.threshold}%</span>
          </div>
          <div className="settings-field">
            <label className="field-label">Medium Risk Threshold (%)</label>
            <input type="range" min={20} max={69} value={model.medThreshold}
              onChange={e => setModel(p => ({ ...p, medThreshold: +e.target.value }))}
              className="range-input" />
            <span className="range-val">{model.medThreshold}%</span>
          </div>
          <div className="settings-field">
            <label className="field-label">Model Version</label>
            <select className="field-input" value={model.modelVersion} onChange={e => setModel(p => ({ ...p, modelVersion: e.target.value }))}>
              <option>v2.4.1</option><option>v2.3.0</option><option>v2.2.5</option>
            </select>
          </div>
        </Section>

        <Section icon={<MdOutlineSecurity />} title="Data & Security">
          <div className="settings-row">
            <div><div className="settings-row-title">Dark Mode</div><div className="settings-row-sub">Switch UI theme</div></div>
            <Toggle value={darkMode} onChange={() => { onToggleDark(); toast(`${darkMode ? 'Light' : 'Dark'} mode activated`, 'info'); }} />
          </div>
          <div className="settings-row">
            <div><div className="settings-row-title">Auto Backup</div><div className="settings-row-sub">Daily data backup</div></div>
            <Toggle value={data.autoBackup} onChange={v => { setData(p => ({ ...p, autoBackup: v })); toast(`Auto backup ${v ? 'enabled' : 'disabled'}`, 'info'); }} />
          </div>
          <div className="settings-field">
            <label className="field-label">Data Retention (days)</label>
            <input type="number" className="field-input" value={data.retentionDays}
              onChange={e => setData(p => ({ ...p, retentionDays: +e.target.value }))} min={30} max={365} />
          </div>
          <div className="settings-field">
            <label className="field-label">Export Format</label>
            <select className="field-input" value={data.exportFormat} onChange={e => setData(p => ({ ...p, exportFormat: e.target.value }))}>
              <option>CSV</option><option>JSON</option><option>Excel</option>
            </select>
          </div>
        </Section>
      </div>
    </div>
  );
}
