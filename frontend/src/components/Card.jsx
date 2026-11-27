export default function Card({
  children,
  className = '',
  surface = 'white',
  hover = true,
  padding = 'p-6',
  ...props
}) {
  const bgClass =
    surface === 'cream'
      ? 'bg-[#FFF5E6]'
      : surface === 'sage'
        ? 'bg-[#EEF2E4]/65'
        : 'bg-[#FFFFFF]';

  const hoverClass = hover
    ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-[#D8B86A]/70'
    : '';

  return (
    <div
      className={`rounded-2xl border border-[#EDE0C8] shadow-soft ${bgClass} ${hoverClass} ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
