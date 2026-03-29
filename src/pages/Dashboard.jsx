import { useState, useEffect, useCallback } from 'react';
import SummaryCards from '../components/SummaryCards';
import CustomerTable from '../components/CustomerTable';
import CustomerDetails from '../components/CustomerDetails';
import Charts from '../components/Charts';
import FileUpload from '../components/FileUpload';
import { fetchCustomers } from '../services/api';
import { MdOutlineRefresh } from 'react-icons/md';
import { useToast } from '../components/ToastProvider';

function LoadingOverlay() {
  return (
    <div className="loading-overlay">
      <div className="loading-card">
        <div className="spinner" />
        <div className="loading-text">Analyzing Customer Data</div>
        <div className="loading-sub">Running AI churn prediction model…</div>
      </div>
    </div>
  );
}

export default function Dashboard({ darkMode }) {
  const [customers,   setCustomers]   = useState([]);
  const [selected,    setSelected]    = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const toast = useToast();

  const load = useCallback((silent = false) => {
    if (!silent) setLoading(true);
    fetchCustomers().then(data => {
      setCustomers(data);
      setLoading(false);
      setLastUpdated(new Date().toLocaleTimeString());
      if (silent) toast('Dashboard data refreshed', 'success');
    });
  }, [toast]);

  useEffect(() => { load(); }, [load]);

  // Auto-refresh every 30 seconds (simulated live data)
  useEffect(() => {
    const id = setInterval(() => load(true), 30000);
    return () => clearInterval(id);
  }, [load]);

  const handleCSVData = (parsed) => {
    setLoading(true);
    setSelected(null);
    setTimeout(() => {
      setCustomers(parsed);
      setLoading(false);
      setLastUpdated(new Date().toLocaleTimeString());
      toast(`Loaded ${parsed.length} customers from CSV`, 'success');
    }, 600);
  };

  return (
    <>
      {loading && <LoadingOverlay />}
      <div className="page-body">
        <FileUpload onDataLoaded={handleCSVData} />

        {customers.length > 0 && (
          <>
            <div className="dashboard-toolbar">
              <span className="last-updated">
                {lastUpdated && <>Last updated: <strong>{lastUpdated}</strong> · Auto-refreshes every 30s</>}
              </span>
              <button className="btn-secondary btn-sm" onClick={() => load(false)}>
                <MdOutlineRefresh /> Refresh Now
              </button>
            </div>

            <SummaryCards customers={customers} />

            <div className="dashboard-grid">
              <CustomerTable
                customers={customers}
                selected={selected}
                onSelect={setSelected}
                onRefresh={() => load(false)}
              />
              <CustomerDetails customer={selected} />
            </div>

            <Charts customers={customers} darkMode={darkMode} />
          </>
        )}
      </div>
    </>
  );
}
