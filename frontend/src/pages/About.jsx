import { BookOpen, Clock, Landmark, Sparkles, Utensils } from 'lucide-react';
import { TEMPLE_IMAGES } from '../data/templeData';
import { useLanguage } from '../hooks/useLanguage';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

const DEITIES = [
  {
    nameEn: 'Sri Karpaga Vinayagar',
    nameTa: 'ஸ்ரீ கற்பக விநாயகர்',
    roleEn: 'Remover of Obstacles & Guardian of New Beginnings',
    roleTa: 'தடைகளை நீக்கி மங்களம் அருளும் முதற்கடவுள்',
    descEn: 'Worshipped first before every daily ritual and seasonal utsavam, blessing devotees with clarity and grace.',
    descTa: 'தினசரி பூஜைகள் மற்றும் திருவிழாக்களுக்கு முன்னதாக முதல் வழிபாடு பெறும் அருள்மிகு விநாயகப் பெருமான்.',
  },
  {
    nameEn: 'Sri Sundareswarar',
    nameTa: 'ஸ்ரீ சுந்தரேஸ்வரர்',
    roleEn: 'Presiding Sanctum Deity (Moolavar)',
    roleTa: 'மூலவர் & கருவறைப் பெருமான்',
    descEn: 'Ancient granite Shiva Lingam receiving six-kaala Agamic abhishekam with vilvam, milk, and sandalwood.',
    descTa: 'ஆறு கால ஆகம அபிஷேகமும் வில்வ அர்ச்சனையும் பெறும் பழமையான கருவறை மூலவர்.',
  },
  {
    nameEn: 'Sri Soundaryanayagi Amman',
    nameTa: 'ஸ்ரீ சௌந்தர்யநாயகி அம்மன்',
    roleEn: 'Compassionate Divine Mother',
    roleTa: 'அருள்மிகு அம்பாள் சந்நிதி',
    descEn: 'Adorned daily with fresh jasmine garlands and kumkum, radiating peace and family harmony.',
    descTa: 'நறுமண மல்லிகை மாலை மற்றும் குங்கும அர்ச்சனையுடன் குடும்ப நலன் அருளும் அன்னை.',
  },
];

const HERITAGE_TIMELINE = [
  {
    era: '16th Century',
    titleEn: 'Stone Sanctum Consecration',
    titleTa: 'கருவறை மற்றும் கற்சிற்ப மண்டபம்',
    descEn: 'Local artisans sculpted the inner granite sanctum and pillared mandapam following traditional Agamic Shilpa Shastra.',
    descTa: 'ஆகம சிற்ப சாஸ்திர முறைப்படி கருங்கல் கருவறையும் அலங்கார மண்டபமும் அமைக்கப்பட்டது.',
  },
  {
    era: '1892',
    titleEn: 'Five-Tiered Rajagopuram & Theppakulam',
    titleTa: 'ஐந்து நிலை ராஜகோபுரம் & தெப்பக்குளம்',
    descEn: 'The ornate eastern Rajagopuram and granite-stepped sacred water tank were consecrated for annual float festivals.',
    descTa: 'திருவிழா தெப்ப உற்சவத்திற்காக ராஜகோபுரமும் படிக்கட்டுத் தெப்பக்குளமும் விரிவுபடுத்தப்பட்டன.',
  },
  {
    era: 'Today',
    titleEn: 'Living Heritage & Community Seva',
    titleTa: 'வாழும் பாரம்பரியம் & அன்னதான சேவை',
    descEn: 'Koovil sustains daily Annadhanam, Thevaram classes for youth, and serene online pooja coordination for devotees worldwide.',
    descTa: 'நித்ய அன்னதானம், திருமுறை வகுப்புகள் மற்றும் உலகெங்கும் உள்ள பக்தர்களுக்கான பூஜை சேவைகளுடன் தொடர்ந்து இயங்குகிறது.',
  },
];

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#FFFDF7]">
      {/* Page Banner */}
      <section className="bg-[#FFF5E6]/70 border-b border-[#EDE0C8] py-14 sm:py-20 temple-kolam-pattern">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            eyebrow={t('Temple Heritage', 'திருக்கோவில் வரலாறு')}
            title={t('Discover Our Temple', 'அருள்மிகு திருக்கோவிலின் பெருமை')}
            tamilSubtitle="அருள்மிகு கற்பக விநாயகர் மற்றும் சுந்தரேஸ்வரர் திருக்கோவில்"
            description={t(
              'A sanctuary shaped by centuries of Tamil Shaivite devotion, Agamic architecture, sacred music, and selfless service.',
              'நூற்றாண்டுகள் பழமையான சைவ ஆகம மரபும், தமிழ் இசையும், அன்னதானத் தொண்டும் இணைந்த புனிதத் திருத்தலம்.'
            )}
          />
        </div>
      </section>

      {/* Story Split Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#EDE0C8] shadow-card">
              <img
                src={TEMPLE_IMAGES.aboutMandapam}
                alt={t('Stone pillar mandapam courtyard', 'கற்சிற்ப மண்டபம்')}
                className="w-full h-[360px] sm:h-[420px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D18E32]">
              {t('Sacred Roots', 'தொன்மைச் சிறப்பு')}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A3B32]">
              {t(
                'Preserving Agamic Worship Across Generations',
                'தலைமுறைகள் கடந்த ஆகம வழிபாடு'
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#806F63] leading-relaxed">
              {t(
                'From the dawn ringing of the sanctum bell during Thirupalliyezhuchi to the quiet evening Arthajamam lullaby, every ritual at Koovil follows traditional Tamil Agamic scriptures. Our stone courtyard and sacred Theppakulam offer a calm refuge away from modern haste.',
                'அதிகாலை திருப்பள்ளியெழுச்சி முதல் இரவு அர்த்தஜாமப் பள்ளியறை வழிபாடு வரை அனைத்து பூஜைகளும் ஆகம விதிப்படி நடைபெறுகின்றன. அமைதியான கற்சிற்ப பிரகாரமும் தெப்பக்குளமும் பக்தர்களுக்கு மன அமைதி அளிக்கின்றன.'
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Card surface="cream" hover={false} padding="p-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#D18E32]" />
                  <div>
                    <p className="font-semibold text-sm text-[#4A3B32]">
                      {t('6 Daily Kaala Poojas', 'ஆறு கால நித்ய பூஜை')}
                    </p>
                    <p className="text-xs text-[#806F63]">05:30 AM – 09:00 PM</p>
                  </div>
                </div>
              </Card>
              <Card surface="cream" hover={false} padding="p-4">
                <div className="flex items-center gap-3">
                  <Utensils className="w-5 h-5 text-[#D18E32]" />
                  <div>
                    <p className="font-semibold text-sm text-[#4A3B32]">
                      {t('Daily Annadhanam', 'தினசரி அன்னதானம்')}
                    </p>
                    <p className="text-xs text-[#806F63]">12:15 PM Noon Service</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Presiding Deities */}
      <section className="py-16 bg-[#FFF5E6]/50 border-y border-[#EDE0C8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={t('Sannadhis', 'சந்நிதிகள்')}
            title={t('Presiding Deities', 'மூலவர் & பரிவார மூர்த்திகள்')}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEITIES.map((d) => (
              <Card key={d.nameEn} surface="white">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF5E6] text-[#D18E32] border border-[#D8B86A]/45 mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#4A3B32]">
                  {t(d.nameEn, d.nameTa)}
                </h3>
                <p className="font-tamil text-sm text-[#D18E32] mt-0.5">{d.nameTa}</p>
                <p className="text-xs font-medium uppercase tracking-wider text-[#806F63] mt-2">
                  {t(d.roleEn, d.roleTa)}
                </p>
                <p className="mt-3 text-sm text-[#806F63] leading-relaxed">
                  {t(d.descEn, d.descTa)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={t('Chronicle', 'வரலாற்றுப் பயணம்')}
            title={t('Temple Heritage Timeline', 'திருக்கோவில் காலவரிசை')}
          />

          <div className="mt-10 space-y-5">
            {HERITAGE_TIMELINE.map((item) => (
              <Card key={item.era} surface="white" className="flex flex-col sm:flex-row gap-4 sm:items-center">
                <span className="inline-flex items-center justify-center shrink-0 rounded-xl bg-[#FFF5E6] border border-[#D8B86A]/55 px-4 py-2 font-display text-lg font-semibold text-[#B8731B] min-w-[125px]">
                  {item.era}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#4A3B32]">
                    {t(item.titleEn, item.titleTa)}
                  </h3>
                  <p className="mt-1 text-sm text-[#806F63] leading-relaxed">
                    {t(item.descEn, item.descTa)}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button to="/pooja" variant="primary" size="lg">
              <Landmark className="w-4 h-4" />
              {t('Book a Pooja', 'பூஜை முன்பதிவு')}
            </Button>
            <Button to="/donations" variant="outline" size="lg">
              <BookOpen className="w-4 h-4" />
              {t('Support Temple Heritage', 'திருப்பணியில் இணைய')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
