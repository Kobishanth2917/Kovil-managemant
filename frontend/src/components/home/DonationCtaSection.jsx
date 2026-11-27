import { HeartHandshake, Sparkles, Utensils, BookOpen } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { TempleDivider } from '../TempleEmblem';
import Button from '../Button';

const CAUSES = [
  { icon: Utensils, labelEn: 'Daily Annadhanam', labelTa: 'நித்ய அன்னதானம்' },
  { icon: Sparkles, labelEn: 'Temple Maintenance', labelTa: 'திருக்கோவில் பராமரிப்பு' },
  { icon: BookOpen, labelEn: 'Vedic Traditions', labelTa: 'ஆகம & வேத பாரம்பரியம்' },
];

export default function DonationCtaSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-[#FFFDF7]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#D8B86A]/55 bg-[#FFF5E6] px-6 py-12 sm:px-12 sm:py-16 text-center shadow-card temple-kolam-pattern">
          <div
            className="pointer-events-none absolute inset-3 rounded-2xl border border-[#D8B86A]/35"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFFDF7] border border-[#D8B86A]/60 text-[#E8A64A] shadow-soft mb-5">
              <HeartHandshake className="w-7 h-7" strokeWidth={1.7} />
            </div>

            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#B8731B] mb-2">
              {t('Sacred Seva & Stewardship', 'திருப்பணி & தர்மம்')}
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A3B32]">
              {t('Support Our Temple', 'திருக்கோவில் திருப்பணியில் இணையுங்கள்')}
            </h2>

            <p className="mt-2 font-tamil text-base text-[#806F63]">
              {t('அறம் செய விரும்பு • ஈகைப் பெருமை', 'Give with devotion, sustain timeless grace')}
            </p>

            <TempleDivider className="my-5" />

            <p className="text-sm sm:text-base text-[#5C4C42] leading-relaxed">
              {t(
                'Your contribution helps us preserve our spiritual traditions, maintain the temple and support community activities.',
                'உங்கள் பங்களிப்பு எமது ஆன்மீக மரபுகளைப் பாதுகாக்கவும், திருக்கோவிலைப் பராமரிக்கவும், சமுதாய நற்பணிகளைத் தொடரவும் உதவுகிறது.'
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {CAUSES.map(({ icon: Icon, labelEn, labelTa }) => (
                <span
                  key={labelEn}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF7]/90 border border-[#D8B86A]/45 px-4 py-2 text-xs sm:text-sm font-medium text-[#4A3B32]"
                >
                  <Icon className="w-4 h-4 text-[#D18E32]" />
                  {t(labelEn, labelTa)}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button to="/donations" variant="primary" size="lg">
                {t('Donate Now', 'நன்கொடை அளிக்க')}
              </Button>
              <Button to="/donations" variant="outline" size="lg">
                {t('View Donation Details', 'நன்கொடை விவரங்கள்')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
