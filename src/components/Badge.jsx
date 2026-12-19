import './badge.css';

const COLORS = ['gray', 'primary', 'error', 'success', 'warning'];

export default function Badge({
  color = 'gray',
  size = 'md',
  children,
  className = '',
  ...rest
}) {
  const colorKey = COLORS.includes(color) ? color : 'gray';
  const classes = ['badge', `badge--${colorKey}`, `badge--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}

export { COLORS };
