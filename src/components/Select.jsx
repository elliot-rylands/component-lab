import './select.css';

export default function Select({
  size = 'md',
  label,
  hint,
  error,
  disabled = false,
  options = [],
  placeholder = 'Select an option',
  className = '',
  ...rest
}) {
  const classes = [
    'select',
    `select--${size}`,
    error ? 'select--error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className="select-wrap">
      {label ? <span className="select__label">{label}</span> : null}
      <select className={classes} disabled={disabled} aria-invalid={!!error} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
      {error ? (
        <span className="select__hint select__hint--error">{error}</span>
      ) : hint ? (
        <span className="select__hint">{hint}</span>
      ) : null}
    </label>
  );
}
