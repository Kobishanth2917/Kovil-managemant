import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import SectionTitle from '../SectionTitle';
import Button from '../Button';

export default function LocationSection() {
  const { t } = useLanguage();
  const { templeInfo } = useTempleStore();

  const mapsDirectionUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    templeInfo.address.en
  )}`;

  return (
    <section id="location" className="py-16 sm:py-24 bg-[#FFFDF7] border-t border-[#EDE0C8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('Visit Us', 'வழித்தடம் & நேரங்கள்')}
          title={t('Temple Location & Darshan Hours', 'கோவில் அமைவிடம் & தரிசன நேரம்')}
          tamilSubtitle={t(templeInfo.address.ta, templeInfo.address.en)}
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-2xl border border-[#EDE0C8] bg-[#FFF5E6]/55 p-6 sm:p-8 flex flex-col justify-between shadow-soft">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF7] border border-[#D8B86A]/50 text-[#D18E32]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {t('Temple Address', 'கோவில் முகவரி')}
                  </h3>
                  <p className="mt-1 text-sm text-[#806F63] leading-relaxed">
                    {t(templeInfo.address.en, templeInfo.address.ta)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF7] border border-[#D8B86A]/50 text-[#D18E32]">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {t('Opening Hours', 'தரிசன நேரம்')}
                  </h3>
                  <div className="mt-2 space-y-1.5 text-sm text-[#806F63]">
                    <div className="flex justify-between gap-2 border-b border-[#EDE0C8]/70 pb-1.5">
                      <span>
                        {t(templeInfo.timings.morning.labelEn, templeInfo.timings.morning.labelTa)}
                      </span>
                      <span className="font-medium text-[#4A3B32]">
                        {templeInfo.timings.morning.time}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 pt-0.5">
                      <span>
                        {t(templeInfo.timings.evening.labelEn, templeInfo.timings.evening.labelTa)}
                      </span>
                      <span className="font-medium text-[#4A3B32]">
                        {templeInfo.timings.evening.time}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF7] border border-[#D8B86A]/50 text-[#D18E32]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {t('Phone', 'தொலைபேசி')}
                  </h3>
                  <a
                    href={`tel:${templeInfo.phone.replace(/\s+/g, '')}`}
                    className="mt-1 inline-block text-sm text-[#806F63] hover:text-[#B8731B] transition-colors"
                  >
                    {templeInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF7] border border-[#D8B86A]/50 text-[#D18E32]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {t('Email', 'மின்னஞ்சல்')}
                  </h3>
                  <a
                    href={`mailto:${templeInfo.email}`}
                    className="mt-1 inline-block text-sm text-[#806F63] hover:text-[#B8731B] transition-colors"
                  >
                    {templeInfo.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EDE0C8]">
              <Button
                href={mapsDirectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
              >
                <Navigation className="w-4 h-4" />
                {t('Get Directions', 'வழித்தடம் பெறுக')}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#EDE0C8] bg-[#FFF5E6] overflow-hidden shadow-soft relative min-h-[340px] flex flex-col">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#EDE0C8] bg-[#FFFDF7]">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4A3B32]">
                <MapPin className="w-4 h-4 text-[#E8A64A]" />
                <span>{t(templeInfo.address.en, templeInfo.address.ta)}</span>
              </div>
              <span className="rounded-full bg-[#EEF2E4] px-2.5 py-0.5 text-[11px] font-medium text-[#53623A]">
                {t('Open Daily', 'தினமும் திறந்திருக்கும்')}
              </span>
            </div>

            <div className="relative flex-1 bg-[#F9F2E2] flex items-center justify-center p-6 overflow-hidden">
              <svg
                className="absolute inset-0 h-full w-full opacity-45"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="map-grid" width="64" height="64" patternUnits="userSpaceOnUse">
                    <path
                      d="M 64 0 L 0 0 0 64"
                      fill="none"
                      stroke="#D8B86A"
                      strokeWidth="0.7"
                      strokeOpacity="0.4"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#map-grid)" />
                <rect
                  x="22%"
                  y="20%"
                  width="56%"
                  height="60%"
                  rx="16"
                  fill="none"
                  stroke="#D8B86A"
                  strokeWidth="2.5"
                  strokeOpacity="0.55"
                />
                <rect
                  x="38%"
                  y="34%"
                  width="24%"
                  height="32%"
                  rx="8"
                  fill="#A8B58A"
                  fillOpacity="0.22"
                  stroke="#A8B58A"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="relative z-10 max-w-sm rounded-2xl bg-[#FFFDF7]/95 backdrop-blur-sm border border-[#D8B86A]/65 p-5 text-center shadow-card">
                <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E8A64A] text-[#FFFDF7] shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="font-display text-xl font-semibold text-[#4A3B32]">
                  {t('Arulmigu Temple — Koovil', 'அருள்மிகு திருக்கோவில் — கோவில்')}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#806F63]">
                  {t(templeInfo.address.en, templeInfo.address.ta)}
                </p>
                <p className="mt-2 text-[11px] font-medium text-[#53623A]">
                  {t(
                    'Wheelchair access & shoe counter available at East Gopuram',
                    'கிழக்கு கோபுர வாயிலில் சக்கர நாற்காலி & காலணி பாதுகாப்பு வசதி உள்ளது'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
