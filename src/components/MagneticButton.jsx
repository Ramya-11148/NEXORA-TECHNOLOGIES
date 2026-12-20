import { Link } from 'react-router-dom';
import { useMagnetic } from '../hooks/useMagnetic';

export function MagneticButton({
  to,
  href,
  children,
  className = 'btn btn-primary',
  onClick,
  type = 'button',
  strength = 0.22,
  ...rest
}) {
  const { ref, handleMouseMove, handleMouseLeave } = useMagnetic(strength);

  const motionProps = {
    ref,
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    ...rest,
  };

  if (to) {
    return (
      <Link to={to} {...motionProps} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} {...motionProps} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} {...motionProps} onClick={onClick}>
      {children}
    </button>
  );
}
