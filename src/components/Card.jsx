import './card.css';
import Button from './Button';

export default function Card({
  variant = 'basic',
  title,
  subtitle,
  children,
  footer,
  image,
  imageAlt = '',
  cta = 'View',
  className = '',
  ...rest
}) {
  const showImage = image && (variant === 'media' || variant === 'media-cta' || variant === 'image');
  return (
    <div className={`card card--${variant} ${className}`} {...rest}>
      {showImage && (
        <div className="card__image">
          <img src={image} alt={imageAlt || title || ''} />
        </div>
      )}
      {(title || subtitle) && (
        <div className="card__header">
          {title && <h3 className="card__title">{title}</h3>}
          {subtitle && <p className="card__subtitle">{subtitle}</p>}
        </div>
      )}
      {children && <div className="card__body">{children}</div>}
      {(footer || variant === 'cta' || variant === 'media-cta') && (
        <div className="card__footer">
          {footer || <Button hierarchy="primary" size="sm">{cta}</Button>}
        </div>
      )}
    </div>
  );
}
