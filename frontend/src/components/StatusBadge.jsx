const TONE_MAP = {
  saffron: 'bg-[#FFF5E6] text-[#B8731B] border-[#E8A64A]/45',
  gold: 'bg-[#FBF4E2] text-[#7A6128] border-[#D8B86A]/55',
  sage: 'bg-[#EEF2E4] text-[#53623A] border-[#A8B58A]/55',
  neutral: 'bg-[#F5EFE6] text-[#806F63] border-[#E2D6C3]',
  pending: 'bg-[#FFF5E6] text-[#B8731B] border-[#E8A64A]/50',
  accepted: 'bg-[#EEF2E4] text-[#53623A] border-[#A8B58A]/55',
  'in progress': 'bg-[#FBF4E2] text-[#7A6128] border-[#D8B86A]/65',
  completed: 'bg-[#E7EFE3] text-[#3B5932] border-[#A8B58A]',
  cancelled: 'bg-[#F7EBE8] text-[#8B4A3E] border-[#D9B6AF]',
};

export default function StatusBadge({ children, tone, status, className = '' }) {
  const key = (tone || status || 'saffron').toLowerCase();
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap ${
        TONE_MAP[key] || TONE_MAP.saffron
      } ${className}`}
    >
      {children || status}
    </span>
  );
}
