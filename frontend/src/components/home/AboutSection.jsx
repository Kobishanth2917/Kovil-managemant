import { ArrowRight, BookOpen, Sparkles, Landmark } from 'lucide-react';
import { TEMPLE_IMAGES } from '../../data/templeData';
import { useLanguage } from '../../hooks/useLanguage';
import SectionTitle from '../SectionTitle';
import Button from '../Button';

const PILLARS = [
  {
    icon: Landmark,
    titleEn: 'Temple History',
    titleTa: 'ஆலய வரலாறு',
    descEn: 'Built in classic Dravidian stone craftsmanship with a five-tiered Rajagopuram and granite mandapams.',
    descTa: 'திராவிட கட்டிடக்கலை மரபில் ஐந்து நிலை ராஜகோபுரமும் கற்சிற்ப மண்டபங்களும் கொண்ட பழமையான ஆலயம்.',
  },
  {
    icon: Sparkles,
    titleEn: 'Spiritual Significance',
    titleTa: 'ஆன்மீக சிறப்பு',
    descEn: 'Daily Agamic kaala poojas, serene meditation halls, and sacred Rudrabhishekam rituals.',
    descTa: 'தினசரி ஆகம பூஜைகள், அமைதியான தியான மண்டபம் மற்றும் புனித அபிஷேக வழிபாடுகள்.',
  },
  {
    icon: BookOpen,
    titleEn: 'Cultural Heritage',
    titleTa: 'பண்பாட்டுப் பாரம்பரியம்',
    descEn: 'Preserving Thevaram, Thiruvasagam, classical Nadaswaram music, and daily Annadhanam service.',
    descTa: 'தேவாரம், திருவாசகம், மங்கள நாதஸ்வர இசை மற்றும் தினசரி அன்னதானத்தைத் தொடர்ந்து பேணும் மையம்.',
  },
];

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-[#FFFDF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                className="hidden sm:block absolute -inset-3 rounded-3xl border border-[#D8B86A]/45 bg-[#FFF5E6]/50"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[#EDE0C8] shadow-card bg-[#FFF5E6]">
                <img
                  src={TEMPLE_IMAGES.aboutMandapam}
                  alt={t(
                    'Carved stone mandapam courtyard with lit brass kuthuvilakku',
                    'குத்துவிளக்கு ஒளிரும் கோவில் கற்சிற்ப மண்டபம்'
                  )}
                  className="w-full h-[340px] sm:h-[440px] object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-xl bg-[#FFFDF7]/92 backdrop-blur-sm border border-[#D8B86A]/50 px-4 py-3 shadow-soft">
                  <p className="font-tamil text-xs font-semibold text-[#D18E32]">
                    தொன்மை • ஆகமம் • அருள்
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#4A3B32] mt-0.5">
                    {t(
                      'Over 400 Years of Living Tamil Temple Tradition',
                      '400 ஆண்டுகளுக்கும் மேலான வாழும் தமிழ் ஆலய மரபு'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionTitle
              align="left"
              eyebrow={t('About The Temple', 'திருக்கோவில் அறிமுகம்')}
              title={t('Discover Our Temple', 'எமது திருக்கோவிலை அறிய')}
              tamilSubtitle={t('அருள்மிகு சுந்தரேஸ்வரர் திருக்கோவில்', 'Arulmigu Sundareswarar Temple')}
              description={t(
                'Koovil stands as a calm spiritual home for families, elders, and seekers—uniting time-honored Tamil temple architecture with compassionate community service.',
                'குடும்பங்கள், பெரியோர்கள் மற்றும் ஆன்மீக அன்பர்கள் அனைவருக்கும் அமைதி தரும் புனித இடமாகவும், தொண்டும் வழிபாடும் இணையும் ஆலயமாகவும் கோவில் திகழ்கிறது.'
              )}
            />

            <div className="mt-7 space-y-4">
              {PILLARS.map(({ icon: Icon, titleEn, titleTa, descEn, descTa }) => (
                <div
                  key={titleEn}
                  className="flex items-start gap-4 rounded-xl border border-[#EDE0C8] bg-[#FFF5E6]/45 p-4 transition-colors hover:bg-[#FFF5E6]/85"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFFDF7] border border-[#D8B86A]/50 text-[#D18E32]">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                      {t(titleEn, titleTa)}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#806F63] leading-relaxed">
                      {t(descEn, descTa)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button to="/about" variant="outline" size="md">
                {t('Read Our Story', 'எமது வரலாற்றை வாசிக்க')}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
