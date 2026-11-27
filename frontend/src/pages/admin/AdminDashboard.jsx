import {
  Calendar,
  CalendarDays,
  Flame,
  HeartHandshake,
  RotateCcw,
  UserCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import DashboardCard from '../../components/DashboardCard';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function AdminDashboard() {
  const { t } = useLanguage();
  const { bookings, festivals, donations, devotees, priests, resetDemoData } = useTempleStore();

  const totalDonationsAmount = donations.reduce((sum, d) => sum + d.amount, 0);
  const activePriestsCount = priests.filter((p) => p.active).length;

  const statusCounts = ['Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'].map(
    (status) => ({
      status,
      count: bookings.filter((b) => b.status === status).length,
    })
  );
  const maxStatusCount = Math.max(1, ...statusCounts.map((s) => s.count));

  const donationByPurpose = donations.reduce((acc, d) => {
    acc[d.purpose] = (acc[d.purpose] || 0) + d.amount;
    return acc;
  }, {});

  return (
    <AdminShell title={t('Admin Dashboard', 'நிர்வாகப் பலகை')}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-sm text-[#806F63]">
          {t(
            'All changes persist in browser localStorage for demo testing.',
            'அனைத்து மாற்றங்களும் உலாவியில் (localStorage) சேமிக்கப்படும்.'
          )}
        </p>
        <Button variant="outline" size="sm" onClick={resetDemoData}>
          <RotateCcw className="w-3.5 h-3.5" />
          {t('Reset Demo Data', 'மாதிரித் தரவை மீட்டமை')}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        <DashboardCard
          title={t('Total Bookings', 'மொத்த முன்பதிவுகள்')}
          value={bookings.length}
          subtitle={t('All statuses combined', 'அனைத்து நிலைகளும்')}
          icon={CalendarDays}
          tone="saffron"
        />
        <DashboardCard
          title={t("Today's Poojas", 'இன்றைய பூஜைகள்')}
          value={bookings.filter((b) => b.status !== 'Cancelled').length}
          subtitle={t('Active daily rituals', 'செயலில் உள்ளவை')}
          icon={Flame}
          tone="gold"
        />
        <DashboardCard
          title={t('Upcoming Festivals', 'வரவிருக்கும் திருவிழாக்கள்')}
          value={festivals.length}
          subtitle={t('Scheduled utsavams', 'திட்டமிடப்பட்டவை')}
          icon={Calendar}
          tone="sage"
        />
        <DashboardCard
          title={t('Total Donations', 'மொத்த நன்கொடை')}
          value={`LKR ${totalDonationsAmount.toLocaleString('en-US')}`}
          subtitle={`${donations.length} ${t('receipts recorded', 'இரசீதுகள்')}`}
          icon={HeartHandshake}
          tone="saffron"
        />
        <DashboardCard
          title={t('Registered Devotees', 'பக்தர்கள்')}
          value={devotees.length}
          subtitle={`${devotees.filter((d) => d.active).length} ${t('active', 'செயலில்')}`}
          icon={Users}
          tone="sage"
        />
        <DashboardCard
          title={t('Active Priests', 'அர்ச்சகர்கள்')}
          value={activePriestsCount}
          subtitle={`${priests.length} ${t('total', 'மொத்தம்')}`}
          icon={UserCheck}
          tone="gold"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card surface="white" hover={false}>
          <h2 className="font-display text-xl font-semibold text-[#4A3B32] mb-5">
            {t('Bookings by Status', 'நிலை வாரியான முன்பதிவுகள்')}
          </h2>
          <div className="space-y-3.5">
            {statusCounts.map(({ status, count }) => (
              <div key={status} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-[#4A3B32]">{status}</span>
                  <span className="text-[#806F63]">{count}</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#FFF5E6] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#E8A64A] transition-all duration-500"
                    style={{ width: `${(count / maxStatusCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card surface="white" hover={false}>
          <h2 className="font-display text-xl font-semibold text-[#4A3B32] mb-5">
            {t('Donations by Purpose (LKR)', 'நோக்கம் வாரியான நன்கொடைகள்')}
          </h2>
          <div className="space-y-3.5">
            {Object.entries(donationByPurpose).map(([purpose, amt]) => (
              <div key={purpose} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-[#4A3B32]">{purpose}</span>
                  <span className="text-[#B8731B]">LKR {amt.toLocaleString('en-US')}</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#EEF2E4] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#A8B58A] transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (amt / Math.max(1, totalDonationsAmount)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AdminShell>
  );
}
