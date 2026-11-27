import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../../data/templeData';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import SectionTitle from '../SectionTitle';
import GalleryCard from '../GalleryCard';
import Modal from '../Modal';
import Button from '../Button';

export default function GallerySection() {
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
    <section className="py-16 sm:py-24 bg-[#FFFDF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('Sacred Moments', 'ஆலயக் காட்சிகள்')}
          title={t('Temple Gallery', 'திருக்கோவில் புகைப்படத் தொகுப்பு')}
          tamilSubtitle={t('சிற்பம், வழிபாடு மற்றும் விழா நினைவுகள்', 'Architecture, Worship & Festivals')}
          description={t(
            'Glimpses of our stone architecture, twilight lamps, daily pooja offerings, and annual temple processions.',
            'கோவில் கற்சிற்பங்கள், தீப ஒளி, பூஜை அலங்காரங்கள் மற்றும் திருவிழாக் காட்சிகளின் தொகுப்பு.'
          )}
        />

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Gallery categories"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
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

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredItems.map((item) => (
            <GalleryCard key={item.id} item={item} onSelect={setLightboxItem} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button to="/gallery" variant="outline" size="md">
            {t('Open Full Gallery', 'முழுப் புகைப்படத் தொகுப்பைப் பார்க்க')}
          </Button>
        </div>
      </div>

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
                className="w-full max-h-[60vh] object-contain mx-auto bg-[#4A3B32]/5"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleNavigate(-1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF7]/90 border border-[#D8B86A]/50 text-[#4A3B32] shadow-soft hover:bg-[#FFFDF7] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate(1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF7]/90 border border-[#D8B86A]/50 text-[#4A3B32] shadow-soft hover:bg-[#FFFDF7] transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
              <p className="text-sm text-[#806F63]">
                {t(lightboxItem.captionEn, lightboxItem.captionTa)}
              </p>
              <span className="text-xs font-medium text-[#D18E32] shrink-0">
                {t(lightboxItem.category, lightboxItem.categoryTa)}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
