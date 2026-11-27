import { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import SectionTitle from '../SectionTitle';
import PoojaCard from '../PoojaCard';
import Button from '../Button';
import BookingModal from '../BookingModal';

export default function PoojaSevaSection() {
  const { t } = useLanguage();
  const { poojas } = useTempleStore();
  const [bookingPooja, setBookingPooja] = useState(null);

  const featuredPoojas = poojas.filter((p) => p.available !== false).slice(0, 4);

  return (
    <section className="py-16 sm:py-24 bg-[#FFF5E6]/45 border-y border-[#EDE0C8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('Sacred Offerings', 'அர்ச்சனை & சேவைகள்')}
          title={t('Pooja & Seva', 'பூஜை மற்றும் சேவைகள்')}
          tamilSubtitle={t('பக்தர்களுக்கான ஆன்மீக வழிபாட்டு சேவைகள்', 'Devotional Offerings & Rituals')}
          description={t(
            'Reserve Archana, Abhishekam, Special Pooja, or Annadhanam in the name of your family and loved ones.',
            'உங்கள் குடும்பத்தினரின் நலனுக்காக அர்ச்சனை, அபிஷேகம், சிறப்பு பூஜை மற்றும் அன்னதான சேவைகளை முன்பதிவு செய்யுங்கள்.'
          )}
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPoojas.map((pooja) => (
            <PoojaCard key={pooja.id} pooja={pooja} onBook={setBookingPooja} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button to="/pooja" variant="primary" size="md">
            {t('View All Poojas & Book Online', 'அனைத்து பூஜைகளையும் பார்க்க')}
          </Button>
        </div>
      </div>

      <BookingModal
        isOpen={Boolean(bookingPooja)}
        onClose={() => setBookingPooja(null)}
        initialPooja={bookingPooja}
      />
    </section>
  );
}
