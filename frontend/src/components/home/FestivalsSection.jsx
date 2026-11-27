import { useState } from 'react';
import { Calendar, Check } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import SectionTitle from '../SectionTitle';
import FestivalCard from '../FestivalCard';
import Modal from '../Modal';
import Button from '../Button';

export default function FestivalsSection() {
  const { t } = useLanguage();
  const { festivals } = useTempleStore();
  const [selectedFestival, setSelectedFestival] = useState(null);

  return (
    <section className="py-16 sm:py-24 bg-[#FFFDF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('Sacred Calendar', 'திருவிழா நாட்காட்டி')}
          title={t('Upcoming Festivals', 'வரவிருக்கும் திருவிழாக்கள்')}
          tamilSubtitle={t('மங்கள உற்சவங்கள் & பெருவிழாக்கள்', 'Auspicious Utsavams & Celebrations')}
          description={t(
            'Join our community in celebrating Thai Pongal, Maha Shivaratri, Panguni Uthiram, and Tamil New Year with sacred rituals.',
            'தைப் பொங்கல், மகா சிவராத்திரி, பங்குனி உத்திரம் மற்றும் தமிழ் புத்தாண்டுப் பெருவிழாக்களில் குடும்பத்துடன் கலந்து கொள்ளுங்கள்.'
          )}
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {festivals.slice(0, 4).map((festival) => (
            <FestivalCard
              key={festival.id}
              festival={festival}
              onViewDetails={setSelectedFestival}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button to="/festivals" variant="outline" size="md">
            {t('Explore Full Festival Calendar', 'முழு திருவிழா நாட்காட்டியைப் பார்க்க')}
          </Button>
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedFestival)}
        onClose={() => setSelectedFestival(null)}
        title={selectedFestival ? t(selectedFestival.nameEn, selectedFestival.nameTa) : ''}
      >
        {selectedFestival && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-xl border border-[#EDE0C8] h-56">
              <img
                src={selectedFestival.image}
                alt={t(selectedFestival.nameEn, selectedFestival.nameTa)}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-tamil text-base font-semibold text-[#D18E32]">
                {selectedFestival.nameTa}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5E6] border border-[#D8B86A]/45 px-3 py-1 text-xs font-medium text-[#4A3B32]">
                <Calendar className="w-3.5 h-3.5 text-[#D18E32]" />
                {t(selectedFestival.dateEn, selectedFestival.dateTa)}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#806F63] leading-relaxed">
              {t(selectedFestival.descEn, selectedFestival.descTa)}
            </p>

            {selectedFestival.specialPoojaEn && (
              <div className="rounded-xl bg-[#EEF2E4]/70 border border-[#A8B58A]/45 px-4 py-3 text-sm text-[#4A3B32]">
                <strong className="font-semibold text-[#53623A]">
                  {t('Special Pooja:', 'சிறப்பு பூஜை:')}
                </strong>{' '}
                {t(selectedFestival.specialPoojaEn, selectedFestival.specialPoojaTa)}
              </div>
            )}

            <div className="rounded-xl bg-[#FFF5E6]/70 border border-[#EDE0C8] p-4">
              <h4 className="font-display text-base font-semibold text-[#4A3B32] mb-2.5">
                {t('Festival Highlights', 'விழாவின் சிறப்பம்சங்கள்')}
              </h4>
              <ul className="space-y-2">
                {(t(selectedFestival.highlightsEn, selectedFestival.highlightsTa) ||
                  selectedFestival.highlightsEn ||
                  []
                ).map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2.5 text-sm text-[#4A3B32]">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#EEF2E4] text-[#53623A]">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setSelectedFestival(null)}>
                {t('Close', 'மூடு')}
              </Button>
              <Button to="/pooja" variant="primary" onClick={() => setSelectedFestival(null)}>
                {t('Book Festival Seva', 'விழா சேவை முன்பதிவு')}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
