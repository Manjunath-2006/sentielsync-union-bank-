import {
  MdOutlineDashboard, MdOutlineAnalytics, MdOutlineSettings,
  MdOutlinePeople, MdOutlineNotifications, MdOutlineAccountBalance,
  MdOutlineHelp
} from 'react-icons/md';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const navItems = [
  { icon: <MdOutlineDashboard />,    label: 'Dashboard'  },
  { icon: <MdOutlineAnalytics />,    label: 'Analytics'  },
  { icon: <MdOutlinePeople />,       label: 'Customers'  },
  { icon: <MdOutlineNotifications />,label: 'Alerts',    badgeKey: 'alerts' },
  { icon: <MdOutlineSettings />,     label: 'Settings'   },
];

export default function Sidebar({ collapsed, onToggle, activePage, onNavigate, alertCount }) {
  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <MdOutlineAccountBalance className="sidebar-brand-icon" />
          <span>SentinelSync</span>
        </div>
        <button className="sidebar-toggle" onClick={onToggle} title={collapsed ? 'Expand' : 'Collapse'}>
          {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>
        {navItems.map(({ icon, label, badgeKey }) => {
          const badge = badgeKey === 'alerts' ? alertCount : null;
          return (
            <div
              key={label}
              className={`nav-item${activePage === label ? ' active' : ''}`}
              onClick={() => onNavigate(label)}
              title={collapsed ? label : ''}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
              {badge > 0 && <span className="nav-badge">{badge}</span>}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="nav-item" title={collapsed ? 'Help' : ''} onClick={() => window.open('mailto:support@sentinelsync.com')}>
          <span className="nav-icon"><MdOutlineHelp /></span>
          <span className="nav-label" style={{ fontSize: 13 }}>Help & Support</span>
        </div>
      </div>
    </aside>
  );
}
