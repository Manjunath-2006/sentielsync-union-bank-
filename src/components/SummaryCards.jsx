import { useEffect, useState } from 'react';
import { MdOutlinePeople, MdOutlineWarning, MdOutlineInfo, MdOutlineCheckCircle } from 'react-icons/md';

function useCountUp(target, duration = 1000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!target) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

function Card({ type, icon, label, value, sub, delay }) {
  const count = useCountUp(value);
  return (
    <div className={`summary-card ${type}`} style={{ animationDelay: `${delay}s` }}>
      <div className="card-icon-wrap">{icon}</div>
      <div className="card-info">
        <div className="card-label">{label}</div>
        <div className="card-value">{count}</div>
        <div className="card-sub">{sub}</div>
      </div>
    </div>
  );
}

export default function SummaryCards({ customers }) {
  const high = customers.filter(c => c.level === 'HIGH').length;
  const medium = customers.filter(c => c.level === 'MEDIUM').length;
  const low = customers.filter(c => c.level === 'LOW').length;

  return (
    <div className="summary-cards">
      <Card type="total" icon={<MdOutlinePeople />} label="Total Customers" value={customers.length} sub="All segments" delay={0} />
      <Card type="high" icon={<MdOutlineWarning />} label="High Risk" value={high} sub="Immediate action needed" delay={0.1} />
      <Card type="medium" icon={<MdOutlineInfo />} label="Medium Risk" value={medium} sub="Monitor closely" delay={0.2} />
      <Card type="low" icon={<MdOutlineCheckCircle />} label="Low Risk" value={low} sub="Stable customers" delay={0.3} />
    </div>
  );
}
