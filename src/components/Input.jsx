import './input.css';

export default function Input({
  size = 'md',
  label,
  hint,
  error,
  disabled = false,
  placeholder = 'Enter text',
  type = 'text',
  className = '',
  ...rest
}) {
  const classes = [
    'input',
    `input--${size}`,
    error ? 'input--error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className="input-wrap">
      {label ? <span className="input__label">{label}</span> : null}
      <input
        type={type}
        className={classes}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={!!error}
        {...rest}
      />
      {error ? (
        <span className="input__hint input__hint--error">{error}</span>
      ) : hint ? (
        <span className="input__hint">{hint}</span>
      ) : null}
    </label>
  );
}
