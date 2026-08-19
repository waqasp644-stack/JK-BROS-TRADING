import { Link } from 'react-router-dom';

export default function Button({
  children,
  to,
  variant = 'primary',
  ...props
}) {
  const className = `btn btn-${variant}`;

  return to ? (
    <Link
      className={className}
      to={to}
    >
      {children}
    </Link>
  ) : (
    <button
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}