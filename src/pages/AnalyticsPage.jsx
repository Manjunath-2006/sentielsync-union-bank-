import { useEffect, useState } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, PointElement, LineElement, Filler, Title
} from 'chart.js';
import { MdOutlineTrendingUp, MdOutlineBarChart, MdOutlinePieChart, MdOutlineSpeed } from 'react-icons/md';
import { fetchAnalytics } from '../services/api';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Filler, Title);

const FONT = "'Inter','Segoe UI',sans-serif";
const TT = { backgroundColor: 'rgba(15,23,42,0.92)', titleFont: { family: FONT, size: 12, weight: 'bold' }, bodyFont: { family: FONT, size: 12 }, padding: 10, cornerRadius: 8 };

export default function AnalyticsPage({ darkMode }) {
  const [data, setData] = useState(null);
  const tc = darkMode ? '#94a3b8' : '#64748b';
  const gc = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

  useEffect(() => { fetchAnalytics().then(setData); }, []);
  if (!data) return <div className="page-body"><div className="loading-inline"><div className="spinner" /></div></div>;

  const trendData = {
    labels: data.monthlyChurn.labels,
    datasets: [
      { label: 'High Risk',   data: data.monthlyChurn.high,   borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.08)',   fill: true, tension: 0.4, pointRadius: 4 },
      { label: 'Medium Risk', data: data.monthlyChurn.medium, borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.08)',  fill: true, tension: 0.4, pointRadius: 4 },
      { label: 'Low Risk',    data: data.monthlyChurn.low,    borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.08)',   fill: true, tension: 0.4, pointRadius: 4 },
    ],
  };

  const retentionData = {
    labels: data.monthlyChurn.labels,
    datasets: [{
      label: 'Retention Rate %',
      data: data.retentionRate,
      borderColor: '#2563eb',
      backgroundColor: 'rgba(37,99,235,0.12)',
      fill: true, tension: 0.4, pointRadius: 5,
      pointBackgroundColor: '#2563eb',
    }],
  };

  const actionSuccessData = {
    labels: Object.keys(data.actionSuccess),
    datasets: [{
      label: 'Success Rate %',
      data: Object.values(data.actionSuccess),
      backgroundColor: ['rgba(239,68,68,0.8)', 'rgba(139,92,246,0.8)', 'rgba(37,99,235,0.8)', 'rgba(249,115,22,0.8)', 'rgba(34,197,94,0.8)'],
      borderRadius: 6, borderSkipped: false,
    }],
  };

  const segmentData = {
    labels: data.segmentRisk.labels,
    datasets: [{
      data: data.segmentRisk.avgRisk.map(v => (v * 100).toFixed(0)),
      backgroundColor: ['rgba(139,92,246,0.8)', 'rgba(37,99,235,0.8)', 'rgba(249,115,22,0.8)'],
      borderColor: ['#8b5cf6', '#2563eb', '#f97316'],
      borderWidth: 2, hoverOffset: 8,
    }],
  };

  const lineOpts = (yLabel) => ({
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: tc, font: { family: FONT, size: 11 }, usePointStyle: true } }, tooltip: TT },
    scales: {
      x: { ticks: { color: tc, font: { family: FONT, size: 10 } }, grid: { display: false }, border: { display: false } },
      y: { ticks: { color: tc, font: { family: FONT, size: 10 } }, grid: { color: gc }, border: { display: false }, beginAtZero: true, title: { display: !!yLabel, text: yLabel, color: tc, font: { size: 10 } } },
    },
    animation: { duration: 700 },
  });

  const barOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { ...TT, callbacks: { label: ctx => ` ${ctx.parsed.y}% success rate` } } },
    scales: {
      x: { ticks: { color: tc, font: { family: FONT, size: 10 } }, grid: { display: false }, border: { display: false } },
      y: { ticks: { color: tc, font: { family: FONT, size: 10 } }, grid: { color: gc }, border: { display: false }, beginAtZero: true, max: 100 },
    },
    animation: { duration: 700 },
  };

  const kpis = [
    { label: 'Avg Churn Risk',    value: '54%',  sub: 'Across all customers',   color: 'var(--accent-orange)' },
    { label: 'Retention Rate',    value: '87%',  sub: 'This month',             color: 'var(--accent-green)'  },
    { label: 'Actions Taken',     value: '142',  sub: 'Last 30 days',           color: 'var(--primary-light)' },
    { label: 'Customers Saved',   value: '38',   sub: 'Churn prevented',        color: '#8b5cf6'              },
  ];

  return (
    <div className="page-body">
      <div className="page-section-title">
        <MdOutlineTrendingUp /> Analytics Overview
        <span className="page-section-sub">Last 7 months · Live data</span>
      </div>

      {/* KPI Row */}
      <div className="kpi-row">
        {kpis.map(k => (
          <div className="kpi-card" key={k.label}>
            <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="analytics-grid-2">
        <div className="chart-card">
          <div className="chart-title"><MdOutlineTrendingUp className="chart-title-icon" /> Monthly Churn Trend by Risk Level</div>
          <div className="chart-wrap" style={{ height: 240 }}><Line data={trendData} options={lineOpts('Customers')} /></div>
        </div>
        <div className="chart-card">
          <div className="chart-title"><MdOutlineSpeed className="chart-title-icon" /> Customer Retention Rate (%)</div>
          <div className="chart-wrap" style={{ height: 240 }}><Line data={retentionData} options={lineOpts('%')} /></div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="analytics-grid-2">
        <div className="chart-card">
          <div className="chart-title"><MdOutlineBarChart className="chart-title-icon" /> Action Success Rates</div>
          <div className="chart-wrap" style={{ height: 220 }}><Bar data={actionSuccessData} options={barOpts} /></div>
        </div>
        <div className="chart-card">
          <div className="chart-title"><MdOutlinePieChart className="chart-title-icon" /> Avg Risk by Segment</div>
          <div className="chart-wrap" style={{ height: 220 }}>
            <Doughnut data={segmentData} options={{
              responsive: true, maintainAspectRatio: false,
              plugins: {
                legend: { position: 'bottom', labels: { color: tc, font: { family: FONT, size: 11 }, usePointStyle: true } },
                tooltip: { ...TT, callbacks: { label: ctx => ` ${ctx.parsed}% avg risk` } },
              },
              animation: { duration: 700 },
            }} />
          </div>
        </div>
      </div>
    </div>
  );
}
