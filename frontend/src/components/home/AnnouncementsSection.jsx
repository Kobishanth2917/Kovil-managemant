import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import SectionTitle from '../SectionTitle';
import AnnouncementCard from '../AnnouncementCard';

export default function AnnouncementsSection() {
  const { t } = useLanguage();
  const { announcements } = useTempleStore();

  const published = announcements.filter((a) => a.published !== false);

  return (
    <section className="py-16 sm:py-20 bg-[#FFF5E6]/50 border-t border-[#EDE0C8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('Temple Notice Board', 'ஆலய அறிவிப்புப் பலகை')}
          title={t('Announcements', 'முக்கிய அறிவிப்புகள்')}
          tamilSubtitle={t('திருவிழா, பூஜை மற்றும் நேர மாற்றங்கள்', 'Schedules, Notices & Updates')}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {published.map((item) => (
            <AnnouncementCard key={item.id} announcement={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
