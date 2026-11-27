import { HeartHandshake, Check } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import Card from './Card';

export default function DonationCard({ purpose, isSelected, onSelect }) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => onSelect(purpose.id)}
      className="text-left w-full focus:outline-none"
    >
      <Card
        surface={isSelected ? 'cream' : 'white'}
        padding="p-5"
        className={`h-full transition-all ${
          isSelected ? 'border-[#E8A64A] ring-2 ring-[#E8A64A]/25' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF5E6] border border-[#D8B86A]/45 text-[#D18E32]">
            <HeartHandshake className="w-5 h-5" />
          </div>
          {isSelected && (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8A64A] text-[#FFFDF7]">
              <Check className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
        <h3 className="mt-3.5 font-display text-xl font-semibold text-[#4A3B32]">
          {t(purpose.titleEn, purpose.titleTa)}
        </h3>
        <p className="mt-1.5 text-sm text-[#806F63] leading-relaxed">
          {t(purpose.descEn, purpose.descTa)}
        </p>
      </Card>
    </button>
  );
}
