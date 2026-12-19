import './checkbox.css';

export default function Checkbox({
  checked = false,
  onChange,
  label,
  supportingText,
  disabled = false,
  size = 'md',
  className = '',
  ...rest
}) {
  return (
    <label className={`checkbox checkbox--${size} ${disabled ? 'is-disabled' : ''} ${className}`}>
      <input
        type="checkbox"
        className="checkbox__input"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        {...rest}
      />
      <span className="checkbox__box" aria-hidden />
      {(label || supportingText) && (
        <span className="checkbox__text">
          {label && <span className="checkbox__label">{label}</span>}
          {supportingText && <span className="checkbox__supporting">{supportingText}</span>}
        </span>
      )}
    </label>
  );
}
