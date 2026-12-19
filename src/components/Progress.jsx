import './progress.css';
export default function Progress({ value = 40, max = 100, label, className = '' }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className={`progress ${className}`}>
      {label && <span className="progress__label">{label}</span>}
      <div className="progress__track"><div className="progress__bar" style={{ width: `${pct}%` }} /></div>
      <span className="progress__pct">{pct}%</span>
    </div>
  );
}
