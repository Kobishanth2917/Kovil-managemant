import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarClock, Search } from 'lucide-react';
import { TODAYS_POOJAS } from '../data/templeData';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import SectionTitle from '../components/SectionTitle';
import PoojaCard from '../components/PoojaCard';
import BookingModal from '../components/BookingModal';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';

export default function Pooja() {
  const { t } = useLanguage();
  const { poojas } = useTempleStore();
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [bookingPooja, setBookingPooja] = useState(null);

  useEffect(() => {
    const serviceId = searchParams.get('service');
    if (serviceId) {
      const found = poojas.find((p) => p.id === serviceId);
      if (found) setBookingPooja(found);
    }
  }, [searchParams, poojas]);

  const categories = ['All', ...new Set(poojas.map((p) => p.categoryEn).filter(Boolean))];

  const filteredPoojas = poojas.filter((p) => {
    if (p.available === false) return false;
    const matchesCategory = selectedCategory === 'All' || p.categoryEn === selectedCategory;
    const matchesSearch =
      !query.trim() ||
      p.nameEn.toLowerCase().includes(query.toLowerCase()) ||
      p.nameTa.includes(query) ||
      p.descEn.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      {/* Header */}
      <section className="bg-[#FFF5E6]/70 border-b border-[#EDE0C8] py-14 sm:py-16 temple-kolam-pattern">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            eyebrow={t('Worship & Sevas', 'பூஜை & சேவைகள்')}
            title={t('Pooja & Seva Booking', 'பூஜை மற்றும் சேவை முன்பதிவு')}
            tamilSubtitle="நித்ய பூஜைகள், அபிஷேகம் & சிறப்பு ஹோமங்கள்"
            description={t(
              'Select a sacred pooja or seva below, choose your preferred date and auspicious time slot, and receive an instant digital confirmation.',
              'விரும்பிய பூஜை அல்லது சேவையைத் தேர்ந்தெடுத்து, தேதி மற்றும் நேரத்தைக் குறித்து உடனடி முன்பதிவு இரசீதைப் பெறுங்கள்.'
            )}
          />
        </div>
      </section>

      {/* Filter & Pooja Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#E8A64A] text-[#FFFDF7] shadow-sm'
                      : 'bg-[#FFF5E6] text-[#4A3B32] border border-[#EDE0C8] hover:border-[#D8B86A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#806F63] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('Search poojas...', 'பூஜை தேடவும்...')}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFFFF] pl-10 pr-4 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPoojas.map((pooja) => (
              <PoojaCard
                key={pooja.id}
                pooja={pooja}
                showTimes
                onBook={(selected) => setBookingPooja(selected)}
              />
            ))}
          </div>

          {filteredPoojas.length === 0 && (
            <Card surface="cream" hover={false} className="text-center py-12 mt-4">
              <p className="text-base font-medium text-[#4A3B32]">
                {t('No matching poojas found.', 'தேடலுக்குப் பொருந்தும் பூஜைகள் இல்லை.')}
              </p>
            </Card>
          )}
        </div>
      </section>

      {/* Daily Pooja Reference */}
      <section className="py-12 sm:py-16 bg-[#FFF5E6]/50 border-t border-[#EDE0C8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-6">
            <CalendarClock className="w-5 h-5 text-[#D18E32]" />
            <h2 className="font-display text-2xl font-semibold text-[#4A3B32]">
              {t('Daily Temple Worship Schedule', 'தினசரி திருக்கோவில் பூஜை அட்டவணை')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TODAYS_POOJAS.map((item) => (
              <Card key={item.id} surface="white" padding="p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-semibold text-[#D18E32]">{item.time}</span>
                  <StatusBadge tone={item.state === 'upcoming' ? 'saffron' : 'sage'}>
                    {t(item.statusEn, item.statusTa)}
                  </StatusBadge>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                  {t(item.nameEn, item.nameTa)}
                </h3>
                <p className="mt-1 text-xs text-[#806F63]">{t(item.detailEn, item.detailTa)}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={Boolean(bookingPooja)}
        onClose={() => setBookingPooja(null)}
        initialPooja={bookingPooja}
      />
    </div>
  );
}
