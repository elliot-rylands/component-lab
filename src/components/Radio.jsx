import './radio.css';
export default function Radio({ name = 'radio', value, checked, onChange, label, disabled, className = '' }) {
  return (
    <label className={`radio ${disabled ? 'is-disabled' : ''} ${className}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} disabled={disabled} />
      <span className="radio__dot" />
      {label && <span className="radio__label">{label}</span>}
    </label>
  );
}
