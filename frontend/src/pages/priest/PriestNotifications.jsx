import { Bell, CheckCheck } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import PriestShell from './PriestShell';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function PriestNotifications() {
  const { t } = useLanguage();
  const { notifications, markNotificationsRead } = useTempleStore();

  const list = notifications.filter((n) => n.targetRole === 'PRIEST');

  return (
    <PriestShell title={t('Priest Notifications', 'அர்ச்சகர் அறிவிப்புகள்')}>
      <Card surface="white" hover={false}>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#D18E32]" />
            <h2 className="font-display text-2xl font-semibold text-[#4A3B32]">
              {t('Recent Alerts', 'சமீபத்திய தகவல்கள்')}
            </h2>
          </div>
          <Button variant="secondary" size="sm" onClick={() => markNotificationsRead('PRIEST')}>
            <CheckCheck className="w-4 h-4" />
            {t('Mark All Read', 'அனைத்தும் படித்ததாகக் குறி')}
          </Button>
        </div>

        <div className="space-y-2.5">
          {list.map((n) => (
            <div
              key={n.id}
              className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 text-sm ${
                n.read
                  ? 'border-[#EDE0C8] bg-[#FFFDF7] text-[#806F63]'
                  : 'border-[#E8A64A]/50 bg-[#FFF5E6]/80 text-[#4A3B32]'
              }`}
            >
              <span>{n.message}</span>
              <span className="text-xs shrink-0">{n.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </PriestShell>
  );
}
