import { useMemo } from 'react';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, Title,
} from 'chart.js';
import { MdOutlinePieChart, MdOutlineBarChart } from 'react-icons/md';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const CHART_FONT = "'Inter', 'Segoe UI', sans-serif";

const baseTooltip = {
  backgroundColor: 'rgba(15,23,42,0.92)',
  titleFont: { family: CHART_FONT, size: 12, weight: 'bold' },
  bodyFont: { family: CHART_FONT, size: 12 },
  padding: 10,
  cornerRadius: 8,
  borderColor: 'rgba(255,255,255,0.1)',
  borderWidth: 1,
};

const baseLegend = {
  labels: { font: { family: CHART_FONT, size: 11 }, padding: 14, usePointStyle: true },
};

export default function Charts({ customers, darkMode }) {
  const textColor = darkMode ? '#94a3b8' : '#64748b';
  const gridColor = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

  const { high, medium, low } = useMemo(() => ({
    high: customers.filter(c => c.level === 'HIGH').length,
    medium: customers.filter(c => c.level === 'MEDIUM').length,
    low: customers.filter(c => c.level === 'LOW').length,
  }), [customers]);

  const actionCounts = useMemo(() => {
    const map = {};
    customers.forEach(c => { map[c.action] = (map[c.action] || 0) + 1; });
    return map;
  }, [customers]);

  const riskBuckets = useMemo(() => {
    const buckets = { '0–20%': 0, '21–40%': 0, '41–60%': 0, '61–80%': 0, '81–100%': 0 };
    customers.forEach(c => {
      const pct = c.risk * 100;
      if (pct <= 20) buckets['0–20%']++;
      else if (pct <= 40) buckets['21–40%']++;
      else if (pct <= 60) buckets['41–60%']++;
      else if (pct <= 80) buckets['61–80%']++;
      else buckets['81–100%']++;
    });
    return buckets;
  }, [customers]);

  const pieData = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [{
      data: [high, medium, low],
      backgroundColor: ['rgba(239,68,68,0.85)', 'rgba(249,115,22,0.85)', 'rgba(34,197,94,0.85)'],
      borderColor: ['#ef4444', '#f97316', '#22c55e'],
      borderWidth: 2,
      hoverOffset: 8,
    }],
  };

  const riskBarData = {
    labels: Object.keys(riskBuckets),
    datasets: [{
      label: 'Customers',
      data: Object.values(riskBuckets),
      backgroundColor: ['rgba(34,197,94,0.8)', 'rgba(34,197,94,0.6)', 'rgba(249,115,22,0.7)', 'rgba(239,68,68,0.7)', 'rgba(239,68,68,0.9)'],
      borderRadius: 6,
      borderSkipped: false,
    }],
  };

  const actionBarData = {
    labels: Object.keys(actionCounts),
    datasets: [{
      label: 'Customers',
      data: Object.values(actionCounts),
      backgroundColor: 'rgba(37,99,235,0.75)',
      hoverBackgroundColor: 'rgba(37,99,235,0.95)',
      borderRadius: 6,
      borderSkipped: false,
    }],
  };

  const barOptions = (title) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { ...baseTooltip, callbacks: { label: ctx => ` ${ctx.parsed.y} customer${ctx.parsed.y !== 1 ? 's' : ''}` } },
      title: { display: false },
    },
    scales: {
      x: {
        ticks: { color: textColor, font: { family: CHART_FONT, size: 10 } },
        grid: { display: false },
        border: { display: false },
      },
      y: {
        ticks: { color: textColor, font: { family: CHART_FONT, size: 10 }, stepSize: 1 },
        grid: { color: gridColor },
        border: { display: false },
        beginAtZero: true,
      },
    },
    animation: { duration: 600, easing: 'easeInOutQuart' },
  });

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { ...baseLegend, position: 'bottom', labels: { ...baseLegend.labels, color: textColor } },
      tooltip: {
        ...baseTooltip,
        callbacks: {
          label: ctx => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const pct = total ? ((ctx.parsed / total) * 100).toFixed(1) : 0;
            return ` ${ctx.parsed} customers (${pct}%)`;
          },
        },
      },
    },
    animation: { duration: 700, easing: 'easeInOutQuart' },
  };

  return (
    <div className="charts-section">
      <div className="chart-card">
        <div className="chart-title">
          <MdOutlinePieChart className="chart-title-icon" />
          Risk Distribution
        </div>
        <div className="chart-wrap">
          <Pie data={pieData} options={pieOptions} />
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-title">
          <MdOutlineBarChart className="chart-title-icon" />
          Risk Score Distribution
        </div>
        <div className="chart-wrap">
          <Bar data={riskBarData} options={barOptions('Risk Score Distribution')} />
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-title">
          <MdOutlineBarChart className="chart-title-icon" />
          Action Distribution
        </div>
        <div className="chart-wrap">
          <Bar data={actionBarData} options={barOptions('Action Distribution')} />
        </div>
      </div>
    </div>
  );
}
