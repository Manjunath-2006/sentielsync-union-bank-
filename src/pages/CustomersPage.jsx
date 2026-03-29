import { useState, useMemo } from 'react';
import { MdOutlinePeople, MdOutlineSearch, MdOutlineFileDownload } from 'react-icons/md';
import { FiUser } from 'react-icons/fi';
import CustomerDetails from '../components/CustomerDetails';
import { useToast } from '../components/ToastProvider';

const LEVEL_COLOR = { HIGH: '#ef4444', MEDIUM: '#f97316', LOW: '#22c55e' };
const SEG_COLOR   = { Premium: '#8b5cf6', Standard: '#2563eb', Business: '#f97316' };

export default function CustomersPage({ customers }) {
  const [search,   setSearch]   = useState('');
  const [segment,  setSegment]  = useState('ALL');
  const [selected, setSelected] = useState(null);
  const toast = useToast();

  const segments = ['ALL', ...new Set(customers.map(c => c.segment).filter(Boolean))];

  const filtered = useMemo(() => customers.filter(c => {
    const q = search.toLowerCase();
    const matchSeg = segment === 'ALL' || c.segment === segment;
    const matchQ   = c.id.toLowerCase().includes(q) || (c.name || '').toLowerCase().includes(q);
    return matchSeg && matchQ;
  }), [customers, search, segment]);

  const exportAll = () => {
    const header = 'ID,Name,Age,Segment,Risk,Level,Balance,Action';
    const rows = filtered.map(c => `${c.id},${c.name},${c.age},${c.segment},${(c.risk*100).toFixed(0)}%,${c.level},$${c.balance},${c.action}`);
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'customers.csv'; a.click();
    URL.revokeObjectURL(url);
    toast(`Exported ${filtered.length} customers`, 'success');
  };

  return (
    <div className="page-body">
      <div className="page-section-title">
        <MdOutlinePeople /> Customer Directory
        <span className="page-section-sub">{customers.length} total customers</span>
        <button className="btn-secondary btn-sm" style={{ marginLeft: 'auto' }} onClick={exportAll}>
          <MdOutlineFileDownload /> Export
        </button>
      </div>

      <div className="customers-toolbar">
        <div className="search-box" style={{ flex: 1, maxWidth: 320 }}>
          <MdOutlineSearch />
          <input placeholder="Search by ID or name…" value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button className="search-clear" onClick={() => setSearch('')}>×</button>}
        </div>
        <div className="filter-tabs">
          {segments.map(s => (
            <button key={s} className={`filter-tab${segment === s ? ' active' : ''}`} onClick={() => setSegment(s)}>{s}</button>
          ))}
        </div>
      </div>

      <div className={`customers-layout${selected ? ' with-detail' : ''}`}>
        <div className="customers-grid">
          {filtered.map(c => (
            <div
              key={c.id}
              className={`customer-card${selected?.id === c.id ? ' selected' : ''}`}
              onClick={() => setSelected(c)}
            >
              <div className="cc-top">
                <div className="cc-avatar" style={{ background: SEG_COLOR[c.segment] || '#2563eb' }}>
                  {(c.name || c.id).charAt(0)}
                </div>
                <div className="cc-info">
                  <div className="cc-name">{c.name || c.id}</div>
                  <div className="cc-id">{c.id}</div>
                </div>
                <span className={`risk-badge ${c.level}`}>{c.level}</span>
              </div>
              <div className="cc-stats">
                <div className="cc-stat">
                  <span className="cc-stat-label">Risk</span>
                  <span className="cc-stat-val" style={{ color: LEVEL_COLOR[c.level] }}>{(c.risk*100).toFixed(0)}%</span>
                </div>
                <div className="cc-stat">
                  <span className="cc-stat-label">Segment</span>
                  <span className="cc-stat-val" style={{ color: SEG_COLOR[c.segment] }}>{c.segment}</span>
                </div>
                <div className="cc-stat">
                  <span className="cc-stat-label">Balance</span>
                  <span className="cc-stat-val">${(c.balance || 0).toLocaleString()}</span>
                </div>
              </div>
              <div className="cc-action">
                <span className="action-chip">{c.action}</span>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="empty-state" style={{ gridColumn: '1/-1' }}>
              <FiUser size={36} style={{ opacity: 0.3 }} />
              <p>No customers found</p>
            </div>
          )}
        </div>

        {selected && (
          <div className="customers-detail-col">
            <CustomerDetails customer={selected} onClose={() => setSelected(null)} />
          </div>
        )}
      </div>
    </div>
  );
}
