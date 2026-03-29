import { useState, useMemo } from 'react';
import { MdOutlinePeople, MdOutlineSearch, MdOutlineFileDownload, MdOutlineRefresh, MdOutlineSort } from 'react-icons/md';
import { FiChevronUp, FiChevronDown } from 'react-icons/fi';
import { useToast } from './ToastProvider';

const LEVEL_COLOR = { HIGH: '#ef4444', MEDIUM: '#f97316', LOW: '#22c55e' };
const FILTERS = ['ALL', 'HIGH', 'MEDIUM', 'LOW'];

export default function CustomerTable({ customers, selected, onSelect, onRefresh }) {
  const [search,  setSearch]  = useState('');
  const [filter,  setFilter]  = useState('ALL');
  const [sortKey, setSortKey] = useState('risk');
  const [sortDir, setSortDir] = useState('desc');
  const toast = useToast();

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const filtered = useMemo(() => {
    let list = customers.filter(c => {
      const matchLevel  = filter === 'ALL' || c.level === filter;
      const q = search.toLowerCase();
      const matchSearch = c.id.toLowerCase().includes(q) ||
        (c.name || '').toLowerCase().includes(q) ||
        c.action.toLowerCase().includes(q);
      return matchLevel && matchSearch;
    });
    list = [...list].sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (typeof av === 'string') { av = av.toLowerCase(); bv = bv.toLowerCase(); }
      return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });
    return list;
  }, [customers, search, filter, sortKey, sortDir]);

  const exportCSV = () => {
    const header = 'ID,Name,Risk Score,Risk Level,Action,Balance';
    const rows = filtered.map(c =>
      `${c.id},${c.name || ''},${(c.risk * 100).toFixed(0)}%,${c.level},${c.action},$${c.balance || 0}`
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'customer_risk_report.csv'; a.click();
    URL.revokeObjectURL(url);
    toast(`Exported ${filtered.length} records to CSV`, 'success');
  };

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <MdOutlineSort style={{ opacity: 0.3 }} />;
    return sortDir === 'asc' ? <FiChevronUp /> : <FiChevronDown />;
  };

  return (
    <div className="table-section">
      <div className="table-header">
        <div className="table-title">
          <MdOutlinePeople color="#2563eb" />
          Customer Risk Table
        </div>
        <div className="search-box">
          <MdOutlineSearch />
          <input
            placeholder="Search by ID, name, action…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="search-clear" onClick={() => setSearch('')}>×</button>}
        </div>
        <div className="filter-tabs">
          {FILTERS.map(f => (
            <button key={f} className={`filter-tab${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="table-actions">
          <button className="tbl-btn" title="Refresh data" onClick={() => { onRefresh(); toast('Data refreshed', 'success'); }}>
            <MdOutlineRefresh />
          </button>
          <button className="tbl-btn" title="Export CSV" onClick={exportCSV}>
            <MdOutlineFileDownload />
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th className="sortable" onClick={() => handleSort('id')}>
                Customer ID <SortIcon col="id" />
              </th>
              <th className="sortable" onClick={() => handleSort('name')}>
                Name <SortIcon col="name" />
              </th>
              <th className="sortable" onClick={() => handleSort('risk')}>
                Risk Score <SortIcon col="risk" />
              </th>
              <th className="sortable" onClick={() => handleSort('level')}>
                Risk Level <SortIcon col="level" />
              </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr
                key={c.id}
                className={selected?.id === c.id ? 'selected' : ''}
                onClick={() => onSelect(c)}
              >
                <td><span className="customer-id">{c.id}</span></td>
                <td>
                  <div className="customer-name-cell">
                    <div className="customer-avatar-sm">{(c.name || c.id).charAt(0)}</div>
                    <span>{c.name || '—'}</span>
                  </div>
                </td>
                <td>
                  <div className="risk-score-bar">
                    <span style={{ fontSize: 13, fontWeight: 700, minWidth: 36, color: LEVEL_COLOR[c.level] }}>
                      {(c.risk * 100).toFixed(0)}%
                    </span>
                    <div className="risk-bar-bg">
                      <div className="risk-bar-fill" style={{ width: `${c.risk * 100}%`, background: LEVEL_COLOR[c.level] }} />
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`risk-badge ${c.level}`}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: LEVEL_COLOR[c.level], display: 'inline-block' }} />
                    {c.level}
                  </span>
                </td>
                <td><span className="action-chip">{c.action}</span></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
                  No customers match your search
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>Showing <strong>{filtered.length}</strong> of <strong>{customers.length}</strong> customers</span>
        <span style={{ color: 'var(--primary-light)', fontWeight: 600, fontSize: 11 }}>
          Click a row to view details →
        </span>
      </div>
    </div>
  );
}
