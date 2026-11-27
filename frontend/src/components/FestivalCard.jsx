import { Calendar, ArrowRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import Button from './Button';

export default function FestivalCard({ festival, onViewDetails }) {
  const { t } = useLanguage();

  return (
    <article
      className={`group rounded-2xl border border-[#EDE0C8] overflow-hidden shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-[#D8B86A]/70 flex flex-col ${festival.pastelClass || 'bg-[#FFF5E6]'}`}
    >
      <div className="relative h-52 overflow-hidden bg-[#EDE0C8]/40">
        <img
          src={festival.image}
          alt={t(festival.nameEn, festival.nameTa)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#4A3B32]/45 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7]/92 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#4A3B32] border border-[#D8B86A]/45">
          <Calendar className="w-3.5 h-3.5 text-[#D18E32]" />
          {t(festival.dateEn, festival.dateTa)}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1 justify-between bg-[#FFFDF7]/70">
        <div>
          <p className="font-tamil text-sm font-medium text-[#D18E32] mb-1">
            {festival.nameTa}
          </p>
          <h3 className="font-display text-2xl font-semibold text-[#4A3B32] leading-snug">
            {festival.nameEn}
          </h3>
          <p className="mt-2.5 text-sm text-[#806F63] leading-relaxed">
            {t(festival.descEn, festival.descTa)}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EDE0C8] flex items-center justify-between">
          <span className="font-tamil text-xs text-[#806F63]">
            {festival.tamilMonth} {t('Month', 'மாதம்')}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(festival)}
          >
            {t('View Details', 'விவரங்கள்')}
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </article>
  );
}
