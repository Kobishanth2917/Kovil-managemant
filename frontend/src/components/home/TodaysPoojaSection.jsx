import { Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { TODAYS_POOJAS } from '../../data/templeData';
import { useLanguage } from '../../hooks/useLanguage';
import SectionTitle from '../SectionTitle';
import StatusBadge from '../StatusBadge';
import Button from '../Button';

export default function TodaysPoojaSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-[#FFF5E6]/55 border-y border-[#EDE0C8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            align="left"
            eyebrow={t("Daily Agamic Schedule", 'தினசரி பூஜை அட்டவணை')}
            title={t("Today's Pooja Timings", 'இன்றைய பூஜை நேரங்கள்')}
            tamilSubtitle={t('நித்ய கால வழிபாடுகள்', "Today's Sacred Worship Schedule")}
            description={t(
              'Experience peaceful darshan across our traditional six-kaala worship timings from early dawn to night.',
              'அதிகாலை முதல் இரவு வரை நடைபெறும் நித்ய கால பூஜைகளில் கலந்து கொண்டு இறையருள் பெறுங்கள்.'
            )}
          />
          <div className="shrink-0">
            <Button to="/pooja" variant="secondary" size="md">
              {t('Book Special Pooja', 'சிறப்பு பூஜை முன்பதிவு')}
            </Button>
          </div>
        </div>

        {/* Clean Responsive Timeline Grid */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-11 left-8 right-8 h-px bg-[#D8B86A]/45"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {TODAYS_POOJAS.map((item) => {
              const isUpcoming = item.state === 'upcoming';
              const isCompleted = item.state === 'completed';

              return (
                <div
                  key={item.id}
                  className={`relative rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${
                    isUpcoming
                      ? 'bg-[#FFFDF7] border-[#E8A64A] shadow-card'
                      : 'bg-[#FFFDF7]/90 border-[#EDE0C8] shadow-soft'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D18E32]">
                      <Clock className="w-4 h-4" />
                      {item.time}
                    </span>

                    <StatusBadge
                      tone={isUpcoming ? 'saffron' : isCompleted ? 'sage' : 'neutral'}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : isUpcoming ? (
                        <Sparkles className="w-3 h-3" />
                      ) : null}
                      {t(item.statusEn, item.statusTa)}
                    </StatusBadge>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#4A3B32]">
                    {t(item.nameEn, item.nameTa)}
                  </h3>
                  <p className="font-tamil text-xs text-[#D18E32] mt-0.5">
                    {item.nameTa}
                  </p>
                  <p className="mt-2.5 text-sm text-[#806F63] leading-relaxed">
                    {t(item.detailEn, item.detailTa)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
