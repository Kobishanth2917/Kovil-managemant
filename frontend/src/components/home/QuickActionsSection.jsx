import { CalendarDays, Flame, HeartHandshake, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QUICK_ACTIONS } from '../../data/templeData';
import { useLanguage } from '../../hooks/useLanguage';

const ICON_MAP = {
  Flame,
  CalendarDays,
  HeartHandshake,
  MapPin,
};

export default function QuickActionsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative z-20 -mt-8 sm:-mt-10 pb-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {QUICK_ACTIONS.map((action) => {
            const IconComponent = ICON_MAP[action.iconName] || Flame;
            return (
              <Link key={action.id} to={action.to} className="block focus:outline-none">
                <div className="group h-full rounded-2xl border border-[#EDE0C8] bg-[#FFF5E6]/95 backdrop-blur-sm p-5 sm:p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-[#D8B86A] hover:bg-[#FFFDF7]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFFDF7] border border-[#D8B86A]/55 text-[#E8A64A] transition-colors duration-300 group-hover:bg-[#E8A64A] group-hover:text-[#FFFDF7]">
                      <IconComponent className="w-5 h-5" strokeWidth={1.9} />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#806F63] opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D18E32]" />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#4A3B32]">
                    {t(action.titleEn, action.titleTa)}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#806F63] leading-relaxed">
                    {t(action.descEn, action.descTa)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
