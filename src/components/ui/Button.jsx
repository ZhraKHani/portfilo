import './Button.css';

/**
 * Button — polymorphic (renders <a> when `href` is present, else <button>).
 * variants: 'primary' | 'ghost' | 'line'
 * sizes:    'md' | 'lg'
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  arrow = false,
  ...rest
}) {
  const cls = `btn btn--${variant} btn--${size} ${className}`.trim();
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {arrow && (
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a className={cls} href={href} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  );
}
