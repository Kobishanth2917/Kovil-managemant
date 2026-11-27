import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-[#E8A64A] text-[#FFFDF7] hover:bg-[#D49235] border border-[#E8A64A] shadow-sm hover:shadow',
  secondary:
    'bg-[#FFF5E6] text-[#4A3B32] hover:bg-[#F7E8CF] border border-[#D8B86A]/50',
  outline:
    'bg-transparent text-[#4A3B32] hover:bg-[#FFF5E6] border border-[#D8B86A]',
  ghost:
    'bg-transparent text-[#4A3B32] hover:bg-[#FFF5E6]/80 border border-transparent',
  sage:
    'bg-[#A8B58A] text-[#FFFDF7] hover:bg-[#93A274] border border-[#A8B58A]',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-xs sm:text-sm rounded-lg',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-7 py-3.5 text-base rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A64A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF7] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.99]';

  const combined = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combined} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combined} {...props}>
      {children}
    </button>
  );
}
