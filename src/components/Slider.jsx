import './slider.css';
export default function Slider({ value = 50, min = 0, max = 100, onChange, label, className = '' }) {
  return (
    <label className={`slider ${className}`}>
      {label && <span className="slider__label">{label}</span>}
      <input type="range" min={min} max={max} value={value} onChange={onChange} />
      <span className="slider__value">{value}</span>
    </label>
  );
}
