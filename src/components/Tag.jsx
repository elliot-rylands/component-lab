import './tag.css';
export default function Tag({ children = 'Tag', color = 'gray', onRemove, className = '' }) {
  return (
    <span className={`tag tag--${color} ${className}`}>
      {children}
      {onRemove && <button type="button" className="tag__remove" onClick={onRemove} aria-label="Remove">×</button>}
    </span>
  );
}
