import { TempleDivider } from './TempleEmblem';

export default function SectionTitle({
  eyebrow,
  title,
  tamilSubtitle,
  description,
  align = 'center',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D18E32] mb-2">
          {eyebrow}
        </span>
      )}

      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A3B32] leading-tight">
        {title}
      </h2>

      {tamilSubtitle && (
        <p className="mt-1.5 font-tamil text-base sm:text-lg font-medium text-[#806F63]">
          {tamilSubtitle}
        </p>
      )}

      {isCentered ? (
        <TempleDivider className="my-4" />
      ) : (
        <div className="my-4 flex items-center gap-2" aria-hidden="true">
          <span className="h-[2px] w-10 rounded-full bg-[#E8A64A]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D8B86A]" />
          <span className="h-px w-16 bg-[#D8B86A]/45" />
        </div>
      )}

      {description && (
        <p className="text-sm sm:text-base text-[#806F63] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
