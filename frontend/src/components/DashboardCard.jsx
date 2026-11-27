import Card from './Card';

export default function DashboardCard({ title, value, subtitle, icon: Icon, tone = 'saffron' }) {
  const iconBg =
    tone === 'sage'
      ? 'bg-[#EEF2E4] text-[#53623A] border-[#A8B58A]/50'
      : tone === 'gold'
        ? 'bg-[#FBF4E2] text-[#7A6128] border-[#D8B86A]/50'
        : 'bg-[#FFF5E6] text-[#D18E32] border-[#E8A64A]/45';

  return (
    <Card surface="white" padding="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#806F63]">{title}</p>
          <p className="mt-2 font-display text-3xl font-semibold text-[#4A3B32]">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-[#806F63]">{subtitle}</p>}
        </div>
        {Icon && (
          <div
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${iconBg}`}
          >
            <Icon className="w-5 h-5" strokeWidth={1.8} />
          </div>
        )}
      </div>
    </Card>
  );
}
