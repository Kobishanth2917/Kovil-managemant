import { ArrowRight, CalendarCheck } from 'lucide-react';
import { TEMPLE_IMAGES } from '../../data/templeData';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import Button from '../Button';

export default function HeroSection() {
  const { t } = useLanguage();
  const { templeInfo } = useTempleStore();

  return (
    <section className="relative overflow-hidden border-b border-[#EDE0C8]">
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex items-center">
        <img
          src={TEMPLE_IMAGES.heroGopuram}
          alt={t(
            'Arulmigu Temple Rajagopuram at golden sunrise',
            'அருள்மிகு திருக்கோவில் ராஜகோபுரம் அதிகாலை தரிசனம்'
          )}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF7]/95 via-[#FFFDF7]/85 to-[#FFF5E6]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF7] via-transparent to-[#FFFDF7]/35" />

        <div
          className="pointer-events-none absolute inset-4 sm:inset-6 rounded-3xl border border-[#D8B86A]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-10 lg:px-12 py-16 sm:py-24">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5E6]/90 border border-[#D8B86A]/55 px-4 py-1.5 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#E8A64A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8731B]">
                {t('Koovil Sacred Sanctuary', 'தொன்மையான தமிழ் திருக்கோவில்')}
              </span>
            </div>

            <h1 className="font-tamil-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#4A3B32] leading-[1.2] tracking-tight">
              அருள்மிகு திருக்கோவில்
            </h1>

            <p className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#7B5A3C]">
              {templeInfo.fullTitle.en}
            </p>

            <div className="my-5 flex items-center gap-3" aria-hidden="true">
              <span className="h-[2px] w-14 rounded-full bg-[#E8A64A]" />
              <span className="h-2 w-2 rotate-45 border border-[#D8B86A] bg-[#FFF5E6]" />
              <span className="h-px w-24 bg-[#D8B86A]/60" />
            </div>

            <p className="text-base sm:text-lg text-[#5C4C42] leading-relaxed max-w-xl">
              {t(templeInfo.heroDescription.en, templeInfo.heroDescription.ta)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Button to="/about" variant="primary" size="lg">
                {t('Explore Temple', 'கோவிலை அறிய')}
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/pooja" variant="secondary" size="lg">
                <CalendarCheck className="w-4 h-4 text-[#D18E32]" />
                {t('Book Pooja', 'பூஜை முன்பதிவு')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
