import { Check, XCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const STEPS = [
  { key: 'Pending', labelEn: 'Pending', labelTa: 'நிலுவை' },
  { key: 'Accepted', labelEn: 'Accepted', labelTa: 'ஏற்கப்பட்டது' },
  { key: 'In Progress', labelEn: 'In Progress', labelTa: 'நடைபெறுகிறது' },
  { key: 'Completed', labelEn: 'Completed', labelTa: 'நிறைவு' },
];

export default function BookingStatusStepper({ status }) {
  const { t } = useLanguage();

  if (status === 'Cancelled') {
    return (
      <div className="rounded-xl border border-[#D9B6AF] bg-[#F7EBE8] px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-[#8B4A3E]">
        <XCircle className="w-5 h-5 shrink-0" />
        <span>
          {t('Booking Cancelled', 'முன்பதிவு ரத்து செய்யப்பட்டது')}
        </span>
      </div>
    );
  }

  const activeIdx = Math.max(
    0,
    STEPS.findIndex((s) => s.key.toLowerCase() === (status || 'Pending').toLowerCase())
  );

  return (
    <div className="w-full py-2">
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {STEPS.map((step, idx) => {
          const isDone = idx <= activeIdx;
          const isCurrent = idx === activeIdx;

          return (
            <div key={step.key} className="flex flex-col items-center text-center relative">
              <div
                className={`z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition-colors ${
                  isDone
                    ? 'bg-[#E8A64A] border-[#E8A64A] text-[#FFFDF7]'
                    : 'bg-[#FFFDF7] border-[#D8B86A]/55 text-[#806F63]'
                } ${isCurrent ? 'ring-4 ring-[#E8A64A]/20' : ''}`}
              >
                {isDone ? <Check className="w-4 h-4" /> : idx + 1}
              </div>
              <span
                className={`mt-1.5 text-[11px] sm:text-xs font-medium ${
                  isDone ? 'text-[#4A3B32]' : 'text-[#806F63]'
                }`}
              >
                {t(step.labelEn, step.labelTa)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
