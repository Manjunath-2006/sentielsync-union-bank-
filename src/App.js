import { useState, useEffect } from 'react';
import Header    from './components/Header';
import Sidebar   from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AnalyticsPage  from './pages/AnalyticsPage';
import CustomersPage  from './pages/CustomersPage';
import AlertsPage     from './pages/AlertsPage';
import SettingsPage   from './pages/SettingsPage';
import { ToastProvider } from './components/ToastProvider';
import { fetchCustomers, fetchAlerts } from './services/api';
import './styles/main.css';

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode,         setDarkMode]         = useState(false);
  const [activePage,       setActivePage]       = useState('Dashboard');
  const [customers,        setCustomers]        = useState([]);
  const [alerts,           setAlerts]           = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    fetchCustomers().then(setCustomers);
    fetchAlerts().then(setAlerts);
  }, []);

  const unreadAlerts = alerts.filter(a => !a.read).length;

  const renderPage = () => {
    switch (activePage) {
      case 'Analytics': return <AnalyticsPage darkMode={darkMode} />;
      case 'Customers': return <CustomersPage customers={customers} />;
      case 'Alerts':    return <AlertsPage alerts={alerts} onAlertsUpdate={setAlerts} />;
      case 'Settings':  return <SettingsPage darkMode={darkMode} onToggleDark={() => setDarkMode(p => !p)} />;
      default:          return <Dashboard darkMode={darkMode} />;
    }
  };

  return (
    <ToastProvider>
      <div className="app-layout">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(p => !p)}
          activePage={activePage}
          onNavigate={setActivePage}
          alertCount={unreadAlerts}
        />
        <div className={`main-content${sidebarCollapsed ? ' sidebar-collapsed' : ''}`}>
          <Header
            darkMode={darkMode}
            onToggleDark={() => setDarkMode(p => !p)}
            alerts={alerts}
            onAlertsUpdate={setAlerts}
            onNavigate={setActivePage}
          />
          {renderPage()}
        </div>
      </div>
    </ToastProvider>
  );
}
