import { Bell, CheckCircle2, Flame, Inbox } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import PriestShell, { PriestRequestList } from './PriestShell';
import DashboardCard from '../../components/DashboardCard';
import Button from '../../components/Button';

export default function PriestDashboard() {
  const { t } = useLanguage();
  const { bookings, notifications } = useTempleStore();

  const activeBookings = bookings.filter((b) => b.status !== 'Cancelled');
  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;
  const unreadNotifs = notifications.filter((n) => n.targetRole === 'PRIEST' && !n.read).length;

  return (
    <PriestShell title={t("Today's Poojas & Overview", 'இன்றைய பூஜைகள்')}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <DashboardCard
          title={t("Today's Poojas", 'இன்றைய பூஜைகள்')}
          value={activeBookings.length}
          icon={Flame}
          tone="saffron"
        />
        <DashboardCard
          title={t('Pending Requests', 'நிலுவை வேண்டுகோள்கள்')}
          value={pendingCount}
          icon={Inbox}
          tone="gold"
        />
        <DashboardCard
          title={t('Completed Poojas', 'நிறைவடைந்தவை')}
          value={completedCount}
          icon={CheckCircle2}
          tone="sage"
        />
        <DashboardCard
          title={t('Notifications', 'அறிவிப்புகள்')}
          value={unreadNotifs}
          icon={Bell}
          tone="saffron"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 className="font-display text-2xl font-semibold text-[#4A3B32]">
          {t("Today's Active Poojas", 'இன்றைய பூஜை வேண்டுகோள்கள்')}
        </h2>
        <div className="flex gap-2">
          <Button to="/priest/requests" variant="secondary" size="sm">
            {t('Pending Queue', 'நிலுவைப் பட்டியல்')}
          </Button>
          <Button to="/priest/schedule" variant="outline" size="sm">
            {t('Day Schedule', 'நேர அட்டவணை')}
          </Button>
        </div>
      </div>

      <PriestRequestList items={activeBookings} />
    </PriestShell>
  );
}
