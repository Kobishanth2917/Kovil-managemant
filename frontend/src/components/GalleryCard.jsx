import { Expand } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function GalleryCard({ item, onSelect }) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group relative block w-full text-left rounded-2xl overflow-hidden border border-[#EDE0C8] bg-[#FFF5E6] shadow-soft transition-all duration-300 hover:shadow-card hover:border-[#D8B86A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A64A]"
      aria-label={t(`View ${item.titleEn}`, `${item.titleTa} படத்தைப் பார்க்க`)}
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={item.image}
          alt={t(item.titleEn, item.titleTa)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#4A3B32]/80 via-[#4A3B32]/15 to-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#FFFDF7]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#4A3B32]">
            {t(item.category, item.categoryTa)}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFDF7]/90 text-[#4A3B32]">
            <Expand className="w-4 h-4" />
          </span>
        </div>

        <div className="text-[#FFFDF7]">
          <h3 className="font-display text-lg font-semibold leading-snug">
            {t(item.titleEn, item.titleTa)}
          </h3>
          <p className="mt-0.5 text-xs text-[#FFF5E6]/90 line-clamp-2">
            {t(item.captionEn, item.captionTa)}
          </p>
        </div>
      </div>
    </button>
  );
}
