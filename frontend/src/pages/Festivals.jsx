import { useState } from 'react';
import { Calendar, Check, Sparkles } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import SectionTitle from '../components/SectionTitle';
import FestivalCard from '../components/FestivalCard';
import Modal from '../components/Modal';
import Button from '../components/Button';
import Card from '../components/Card';

export default function Festivals() {
  const { t } = useLanguage();
  const { festivals } = useTempleStore();
  const [selectedFestival, setSelectedFestival] = useState(null);

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      <section className="bg-[#FFF5E6]/70 border-b border-[#EDE0C8] py-14 sm:py-16 temple-kolam-pattern">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            eyebrow={t('Sacred Calendar', 'திருவிழா நாட்காட்டி')}
            title={t('Temple Festivals & Utsavams', 'திருவிழாக்கள் மற்றும் உற்சவங்கள்')}
            tamilSubtitle="தைப் பொங்கல் • மகா சிவராத்திரி • பங்குனி உத்திரம் • தமிழ் புத்தாண்டு"
            description={t(
              'Explore our annual Tamil festival calendar, special pooja timings, and community celebrations.',
              'ஆண்டு முழுவதும் நடைபெறும் தமிழ் திருவிழாக்கள், சிறப்பு பூஜை நேரங்கள் மற்றும் உற்சவ விவரங்களைப் பாருங்கள்.'
            )}
          />
        </div>
      </section>

      {/* Festival Calendar Quick Strip */}
      <section className="py-10 border-b border-[#EDE0C8] bg-[#FFFDF7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-5">
            <Calendar className="w-5 h-5 text-[#D18E32]" />
            <h2 className="font-display text-2xl font-semibold text-[#4A3B32]">
              {t('Festival Calendar Overview', 'திருவிழா நாட்காட்டி சுருக்கம்')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {festivals.map((fest) => (
              <Card
                key={fest.id}
                surface="cream"
                padding="p-4"
                className="cursor-pointer"
                onClick={() => setSelectedFestival(fest)}
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B8731B]">
                  {t(fest.dateEn, fest.dateTa)}
                </span>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#4A3B32]">
                  {t(fest.nameEn, fest.nameTa)}
                </h3>
                <p className="font-tamil text-xs text-[#806F63] mt-0.5">{fest.nameTa}</p>
                <p className="mt-2 text-xs text-[#53623A] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span className="line-clamp-1">
                    {t(fest.specialPoojaEn || fest.descEn, fest.specialPoojaTa || fest.descTa)}
                  </span>
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Festival Cards */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {festivals.map((festival) => (
              <FestivalCard
                key={festival.id}
                festival={festival}
                onViewDetails={setSelectedFestival}
              />
            ))}
          </div>
        </div>
      </section>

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
              <div className="rounded-xl bg-[#EEF2E4]/75 border border-[#A8B58A]/50 p-4 text-sm text-[#4A3B32]">
                <p className="font-semibold text-[#53623A] mb-1">
                  {t('Special Pooja Information', 'சிறப்பு பூஜை விவரம்')}
                </p>
                <p>{t(selectedFestival.specialPoojaEn, selectedFestival.specialPoojaTa)}</p>
              </div>
            )}

            <div className="rounded-xl bg-[#FFF5E6]/70 border border-[#EDE0C8] p-4">
              <h4 className="font-display text-base font-semibold text-[#4A3B32] mb-2.5">
                {t('Festival Highlights', 'சிறப்பம்சங்கள்')}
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

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setSelectedFestival(null)}>
                {t('Close', 'மூடு')}
              </Button>
              <Button to="/pooja" variant="primary" onClick={() => setSelectedFestival(null)}>
                {t('Book Festival Seva', 'பூஜை முன்பதிவு')}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
