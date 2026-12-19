import './textarea.css';

export default function Textarea({
  size = 'md',
  label,
  hint,
  error,
  disabled = false,
  placeholder = 'Enter a description',
  rows = 4,
  className = '',
  ...rest
}) {
  const classes = [
    'textarea',
    `textarea--${size}`,
    error ? 'textarea--error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className="textarea-wrap">
      {label ? <span className="textarea__label">{label}</span> : null}
      <textarea
        className={classes}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        aria-invalid={!!error}
        {...rest}
      />
      {error ? (
        <span className="textarea__hint textarea__hint--error">{error}</span>
      ) : hint ? (
        <span className="textarea__hint">{hint}</span>
      ) : null}
    </label>
  );
}
