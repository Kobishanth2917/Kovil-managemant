import { Bell, Calendar } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import Card from './Card';
import StatusBadge from './StatusBadge';

export default function AnnouncementCard({ announcement }) {
  const { t } = useLanguage();

  return (
    <Card surface="white" className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <StatusBadge tone={announcement.badgeTone || 'saffron'}>
            <Bell className="w-3 h-3" />
            {t(announcement.category, announcement.categoryTa || announcement.category)}
          </StatusBadge>
          <span className="inline-flex items-center gap-1 text-xs text-[#806F63]">
            <Calendar className="w-3.5 h-3.5 text-[#D8B86A]" />
            {t(announcement.date, announcement.dateTa || announcement.date)}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold text-[#4A3B32] leading-snug">
          {t(announcement.titleEn, announcement.titleTa || announcement.titleEn)}
        </h3>
        <p className="mt-2.5 text-sm text-[#806F63] leading-relaxed">
          {t(announcement.descEn, announcement.descTa || announcement.descEn)}
        </p>
      </div>
    </Card>
  );
}
