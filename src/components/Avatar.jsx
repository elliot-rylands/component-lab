import './avatar.css';
export default function Avatar({ src, alt = '', size = 'md', name = 'ER', className = '' }) {
  const classes = ['avatar', `avatar--${size}`, className].filter(Boolean).join(' ');
  return src
    ? <img className={classes} src={src} alt={alt} />
    : <span className={classes}>{name.slice(0, 2).toUpperCase()}</span>;
}
