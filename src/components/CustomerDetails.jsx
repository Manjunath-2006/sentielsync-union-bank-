import { useState } from 'react';
import {
  MdOutlineWarning, MdOutlinePhone, MdOutlineEmail,
  MdOutlineSms, MdOutlineLocalOffer, MdOutlineBlock,
  MdOutlineClose, MdOutlineOpenInNew
} from 'react-icons/md';
import { FiAlertCircle, FiList, FiZap, FiCheck, FiClock } from 'react-icons/fi';
import { useToast } from './ToastProvider';

const ACTION_META = {
  'Call Customer': { icon: <MdOutlinePhone />,      color: '#ef4444', label: 'Initiate Call',   toast: 'Calling customer…',           type: 'info'    },
  'Send Email':    { icon: <MdOutlineEmail />,       color: '#2563eb', label: 'Send Email',      toast: 'Email queued for delivery',   type: 'success' },
  'Send SMS':      { icon: <MdOutlineSms />,         color: '#f97316', label: 'Send SMS',        toast: 'SMS sent successfully',       type: 'success' },
  'Send Offer':    { icon: <MdOutlineLocalOffer />,  color: '#8b5cf6', label: 'Send Offer',      toast: 'Retention offer dispatched',  type: 'success' },
  'No Action':     { icon: <MdOutlineBlock />,       color: '#22c55e', label: 'Mark Reviewed',   toast: 'Customer marked as reviewed', type: 'info'    },
};

const SEGMENT_COLOR = { Premium: '#8b5cf6', Standard: '#2563eb', Business: '#f97316' };

export default function CustomerDetails({ customer, onClose }) {
  const [actionDone, setActionDone] = useState({});
  const toast = useToast();

  if (!customer) {
    return (
      <div className="details-panel">
        <div className="details-header">
          <div className="details-header-title">Customer Details</div>
          <div className="details-customer-id">—</div>
        </div>
        <div className="no-selection">
          <div className="no-selection-icon">👆</div>
          <p>Select a customer from the table to view their risk profile and recommended actions.</p>
        </div>
      </div>
    );
  }

  const { id, name, age, segment, risk, level, reasons, action, lastContact, accountAge, balance } = customer;
  const meta = ACTION_META[action] || ACTION_META['No Action'];
  const done = actionDone[id];

  const handleAction = () => {
    setActionDone(p => ({ ...p, [id]: true }));
    toast(`${id} · ${meta.toast}`, meta.type);
  };

  const handleSecondary = (label, msg, type) => {
    toast(`${id} · ${msg}`, type);
  };

  return (
    <div className="details-panel fade-in" key={id}>
      <div className="details-header" style={{ position: 'relative' }}>
        <div className="details-header-title">Customer Profile</div>
        <div className="details-customer-id">{id}</div>
        <div className="details-name">{name}</div>
        {onClose && (
          <button className="details-close-btn" onClick={onClose} title="Close">
            <MdOutlineClose />
          </button>
        )}
      </div>

      <div className="details-body">
        {/* Risk Score */}
        <div className="risk-score-display">
          <div className={`risk-score-number ${level}`}>{(risk * 100).toFixed(0)}%</div>
          <div className="risk-score-label">
            <span className={`risk-badge ${level}`}>{level} RISK</span>
          </div>
          <div className="risk-score-bar" style={{ marginTop: 10, justifyContent: 'center' }}>
            <div className="risk-bar-bg" style={{ maxWidth: 160, flex: 'none', width: 160 }}>
              <div className="risk-bar-fill" style={{
                width: `${risk * 100}%`,
                background: level === 'HIGH' ? 'var(--accent-red)' : level === 'MEDIUM' ? 'var(--accent-orange)' : 'var(--accent-green)'
              }} />
            </div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="details-section">
          <div className="details-section-title"><FiList /> Customer Info</div>
          <div className="info-grid">
            <div className="info-cell"><span className="info-key">Age</span><span className="info-val">{age} yrs</span></div>
            <div className="info-cell">
              <span className="info-key">Segment</span>
              <span className="info-val" style={{ color: SEGMENT_COLOR[segment] || 'var(--text)', fontWeight: 700 }}>{segment}</span>
            </div>
            <div className="info-cell"><span className="info-key">Account Age</span><span className="info-val">{accountAge} yrs</span></div>
            <div className="info-cell"><span className="info-key">Balance</span><span className="info-val">${balance?.toLocaleString()}</span></div>
            <div className="info-cell" style={{ gridColumn: '1/-1' }}>
              <span className="info-key">Last Contact</span>
              <span className="info-val">{lastContact}</span>
            </div>
          </div>
        </div>

        {/* Risk Factors */}
        <div className="details-section">
          <div className="details-section-title"><FiAlertCircle /> Risk Factors</div>
          <ul className="reasons-list">
            {reasons.map((r, i) => (
              <li key={i}><span className="reason-dot" />{r}</li>
            ))}
          </ul>
        </div>

        {/* Recommended Action */}
        <div className="details-section">
          <div className="details-section-title"><FiZap /> Recommended Action</div>
          <div className="action-box">
            <span className="action-icon" style={{ color: meta.color }}>{meta.icon}</span>
            <div style={{ flex: 1 }}>
              <div className="action-text">{action}</div>
              <div className="action-sub">AI-recommended outreach strategy</div>
            </div>
            {done && <FiCheck style={{ color: 'var(--accent-green)', fontSize: 18 }} />}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button
            className={`action-btn-primary${done ? ' done' : ''}`}
            style={{ '--btn-color': meta.color }}
            onClick={handleAction}
            disabled={done}
          >
            {done ? <><FiCheck /> Done</> : <>{meta.icon} {meta.label}</>}
          </button>

          <div className="action-btn-row">
            <button className="action-btn-sm" title="Schedule Follow-up"
              onClick={() => handleSecondary('schedule', 'Follow-up scheduled for tomorrow', 'info')}>
              <FiClock /> Schedule
            </button>
            <button className="action-btn-sm" title="View Full Profile"
              onClick={() => handleSecondary('profile', 'Full profile view coming soon', 'info')}>
              <MdOutlineOpenInNew /> Profile
            </button>
            <button className="action-btn-sm action-btn-danger" title="Flag as Churned"
              onClick={() => handleSecondary('flag', `${id} flagged as churned`, 'warning')}>
              <MdOutlineWarning /> Flag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
