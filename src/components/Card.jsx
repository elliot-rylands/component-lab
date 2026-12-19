import './card.css';

export default function Card({
  title,
  subtitle,
  children,
  footer,
  className = '',
  ...rest
}) {
  return (
    <div className={`card ${className}`} {...rest}>
      {(title || subtitle) && (
        <div className="card__header">
          {title && <h3 className="card__title">{title}</h3>}
          {subtitle && <p className="card__subtitle">{subtitle}</p>}
        </div>
      )}
      {children && <div className="card__body">{children}</div>}
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  );
}
