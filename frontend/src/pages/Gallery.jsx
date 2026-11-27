import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/templeData';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import SectionTitle from '../components/SectionTitle';
import GalleryCard from '../components/GalleryCard';
import Modal from '../components/Modal';

export default function Gallery() {
  const { t } = useLanguage();
  const { gallery } = useTempleStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? gallery
      : gallery.filter((item) => item.category === activeCategory);

  const currentIndex = lightboxItem
    ? filteredItems.findIndex((item) => item.id === lightboxItem.id)
    : -1;

  const handleNavigate = (direction) => {
    if (filteredItems.length === 0 || currentIndex === -1) return;
    const nextIdx = (currentIndex + direction + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      <section className="bg-[#FFF5E6]/70 border-b border-[#EDE0C8] py-14 sm:py-16 temple-kolam-pattern">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            eyebrow={t('Sacred Moments', 'ஆலயக் காட்சிகள்')}
            title={t('Temple Gallery', 'திருக்கோவில் புகைப்படத் தொகுப்பு')}
            tamilSubtitle="சிற்பம் • வழிபாடு • திருவிழா • நிகழ்வுகள்"
            description={t(
              'Explore photographs of our Rajagopuram, granite mandapams, sacred pooja rituals, and annual temple festivals.',
              'கோவில் ராஜகோபுரம், கற்சிற்ப மண்டபம், அபிஷேக அலங்காரம் மற்றும் திருவிழாக் காட்சிகளைப் பாருங்கள்.'
            )}
          />
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                    isSelected
                      ? 'bg-[#E8A64A] text-[#FFFDF7] shadow-sm'
                      : 'bg-[#FFF5E6] text-[#4A3B32] border border-[#EDE0C8] hover:border-[#D8B86A]'
                  }`}
                >
                  {t(category.labelEn, category.labelTa)}
                </button>
              );
            })}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="break-inside-avoid">
                <GalleryCard item={item} onSelect={setLightboxItem} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem ? t(lightboxItem.titleEn, lightboxItem.titleTa) : ''}
        maxWidth="max-w-3xl"
      >
        {lightboxItem && (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-xl border border-[#EDE0C8] bg-[#FFF5E6]">
              <img
                src={lightboxItem.image}
                alt={t(lightboxItem.titleEn, lightboxItem.titleTa)}
                className="w-full max-h-[65vh] object-contain mx-auto bg-[#4A3B32]/5"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleNavigate(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF7]/90 border border-[#D8B86A]/50 text-[#4A3B32] shadow-soft hover:bg-[#FFFDF7]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate(1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF7]/90 border border-[#D8B86A]/50 text-[#4A3B32] shadow-soft hover:bg-[#FFFDF7]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm text-[#806F63]">
                {t(lightboxItem.captionEn, lightboxItem.captionTa)}
              </p>
              <span className="text-xs font-semibold text-[#D18E32] shrink-0">
                {t(lightboxItem.category, lightboxItem.categoryTa)}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
