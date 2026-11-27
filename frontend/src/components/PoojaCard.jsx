import { ArrowRight, Clock, Droplets, Flame, Sparkles, Sun, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import Card from './Card';
import Button from './Button';

const ICON_MAP = {
  Sparkles,
  Droplets,
  Flame,
  UtensilsCrossed,
  Sun,
};

export default function PoojaCard({ pooja, onBook, showTimes = false }) {
  const { lang, t } = useLanguage();
  const IconComponent = ICON_MAP[pooja.iconName] || Flame;

  return (
    <Card className="flex flex-col justify-between h-full group" surface="white">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF5E6] border border-[#D8B86A]/45 text-[#D18E32] transition-colors group-hover:bg-[#E8A64A] group-hover:text-[#FFFDF7]">
            <IconComponent className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#806F63] bg-[#FFF5E6]/80 px-2.5 py-1 rounded-full border border-[#EDE0C8]">
            <Clock className="w-3.5 h-3.5 text-[#D18E32]" />
            {t(pooja.durationEn, pooja.durationTa)}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold text-[#4A3B32]">
          {t(pooja.nameEn, pooja.nameTa)}
        </h3>
        {lang === 'en' && (
          <p className="font-tamil text-sm text-[#806F63] mt-0.5">{pooja.nameTa}</p>
        )}

        <p className="mt-3 text-sm text-[#806F63] leading-relaxed">
          {t(pooja.descEn, pooja.descTa)}
        </p>

        {showTimes && pooja.availableTimes?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {pooja.availableTimes.map((slot) => (
              <span
                key={slot}
                className="rounded-lg bg-[#FFF5E6]/85 border border-[#EDE0C8] px-2.5 py-1 text-[11px] font-medium text-[#4A3B32]"
              >
                {slot}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-[#EDE0C8]/80 flex items-center justify-between gap-3">
        <div>
          <span className="block text-[11px] uppercase tracking-wider text-[#806F63]">
            {t('Offering', 'கட்டணம்')}
          </span>
          <span className="text-lg font-semibold text-[#4A3B32]">
            LKR {Number(pooja.price).toLocaleString('en-US')}
          </span>
        </div>

        {onBook ? (
          <Button onClick={() => onBook(pooja)} variant="secondary" size="sm">
            {t('Book Now', 'முன்பதிவு')}
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        ) : (
          <Button to={`/pooja?service=${pooja.id}`} variant="secondary" size="sm">
            {t('Book Now', 'முன்பதிவு')}
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </Card>
  );
}
