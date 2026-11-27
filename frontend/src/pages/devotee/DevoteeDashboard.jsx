import { useState } from 'react';
import { Bell, Calendar, CheckCircle2, Flame, HeartHandshake, Plus } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import DevoteeShell from './DevoteeShell';
import DashboardCard from '../../components/DashboardCard';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import BookingModal from '../../components/BookingModal';

export default function DevoteeDashboard() {
  const { t } = useLanguage();
  const { currentUser, bookings, donations, notifications } = useTempleStore();
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const devoteeName = currentUser?.name || 'Meenakshi Sundaram';
  const myBookings = bookings.filter(
    (b) => b.devoteeId === (currentUser?.id || 'dev-1') || b.devoteeName === devoteeName
  );
  const upcomingBookings = myBookings.filter(
    (b) => b.status !== 'Completed' && b.status !== 'Cancelled'
  );
  const completedCount = myBookings.filter((b) => b.status === 'Completed').length;
  const myDonations = donations.filter(
    (d) => d.devoteeId === (currentUser?.id || 'dev-1') || d.donorName === devoteeName
  );
  const totalDonated = myDonations.reduce((sum, d) => sum + d.amount, 0);
  const devoteeNotifs = notifications.filter((n) => n.targetRole === 'DEVOTEE');

  return (
    <DevoteeShell title={t('Devotee Dashboard', 'பக்தர் பலகை')}>
      <Card
        surface="cream"
        hover={false}
        className="mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <p className="font-tamil text-xs font-semibold text-[#D18E32]">வணக்கம் • ஓம் நமசிவாய</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#4A3B32] mt-0.5">
            {t(`Welcome, ${devoteeName}`, `நல்வரவு, ${devoteeName}`)}
          </h2>
          <p className="text-sm text-[#806F63] mt-1">
            {t(
              'View upcoming pooja bookings, track priest updates, and review your donations.',
              'உங்கள் வரவிருக்கும் பூஜைகள், அர்ச்சகர் அறிவிப்புகள் மற்றும் நன்கொடைகளைப் பார்க்கலாம்.'
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="primary" size="md" onClick={() => setBookingModalOpen(true)}>
            <Plus className="w-4 h-4" />
            {t('Book Pooja', 'பூஜை முன்பதிவு')}
          </Button>
          <Button to="/donations" variant="outline" size="md">
            {t('Donate', 'நன்கொடை')}
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <DashboardCard
          title={t('Upcoming Bookings', 'வரவிருக்கும் பூஜைகள்')}
          value={upcomingBookings.length}
          subtitle={t('Active sankalpam requests', 'செயலில் உள்ளவை')}
          icon={Flame}
          tone="saffron"
        />
        <DashboardCard
          title={t('Completed Poojas', 'நிறைவடைந்த பூஜைகள்')}
          value={completedCount}
          subtitle={t('Performed rituals', 'நிறைவுற்றவை')}
          icon={CheckCircle2}
          tone="sage"
        />
        <DashboardCard
          title={t('Total Donations', 'மொத்த நன்கொடை')}
          value={`LKR ${totalDonated.toLocaleString('en-US')}`}
          subtitle={`${myDonations.length} ${t('receipts recorded', 'இரசீதுகள்')}`}
          icon={HeartHandshake}
          tone="gold"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Button variant="secondary" className="justify-between" onClick={() => setBookingModalOpen(true)}>
          <span>{t('Book New Pooja', 'புதிய பூஜை முன்பதிவு')}</span>
          <Flame className="w-4 h-4 text-[#D18E32]" />
        </Button>
        <Button to="/devotee/bookings" variant="secondary" className="justify-between">
          <span>{t('View My Bookings', 'எனது முன்பதிவுகள்')}</span>
          <Calendar className="w-4 h-4 text-[#D18E32]" />
        </Button>
        <Button to="/devotee/donations" variant="secondary" className="justify-between">
          <span>{t('Donation History', 'நன்கொடை வரலாறு')}</span>
          <HeartHandshake className="w-4 h-4 text-[#D18E32]" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upcoming Bookings */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl font-semibold text-[#4A3B32]">
              {t('Upcoming Bookings', 'வரவிருக்கும் பூஜைகள்')}
            </h3>
            <Button to="/devotee/bookings" variant="ghost" size="sm">
              {t('View All', 'அனைத்தும்')}
            </Button>
          </div>
          {upcomingBookings.length === 0 ? (
            <Card surface="white" hover={false}>
              <p className="text-sm text-[#806F63]">
                {t('No upcoming bookings yet.', 'வரவிருக்கும் பூஜை முன்பதிவுகள் இல்லை.')}
              </p>
            </Card>
          ) : (
            upcomingBookings.slice(0, 3).map((b) => (
              <Card key={b.id} surface="white" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#806F63]">{b.id}</span>
                  <h4 className="font-display text-xl font-semibold text-[#4A3B32]">{b.poojaName}</h4>
                  <p className="text-xs text-[#806F63] mt-0.5">
                    {b.date} • {b.time} — LKR {b.totalAmount.toLocaleString('en-US')}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <StatusBadge status={b.status} />
                  <Button to={`/devotee/bookings/${b.id}`} variant="outline" size="sm">
                    {t('Details', 'விவரம்')}
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Recent Donations & Updates */}
        <div className="lg:col-span-5 space-y-6">
          <Card surface="white" hover={false}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-xl font-semibold text-[#4A3B32]">
                {t('Recent Donations', 'சமீபத்திய நன்கொடைகள்')}
              </h3>
              <Button to="/devotee/donations" variant="ghost" size="sm">
                {t('All', 'அனைத்தும்')}
              </Button>
            </div>
            <div className="space-y-2.5">
              {myDonations.slice(0, 3).map((d) => (
                <div
                  key={d.id}
                  className="rounded-xl bg-[#FFF5E6]/65 border border-[#EDE0C8] px-3.5 py-2.5 flex items-center justify-between text-sm"
                >
                  <div>
                    <p className="font-medium text-[#4A3B32]">{d.purpose}</p>
                    <p className="text-xs text-[#806F63]">{d.date}</p>
                  </div>
                  <span className="font-semibold text-[#B8731B]">
                    LKR {d.amount.toLocaleString('en-US')}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {devoteeNotifs.length > 0 && (
            <Card surface="white" hover={false}>
              <div className="flex items-center gap-2 mb-3">
                <Bell className="w-4 h-4 text-[#D18E32]" />
                <h3 className="font-display text-xl font-semibold text-[#4A3B32]">
                  {t('Priest Updates', 'அர்ச்சகர் அறிவிப்புகள்')}
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-[#4A3B32]">
                {devoteeNotifs.slice(0, 3).map((n) => (
                  <li key={n.id} className="rounded-xl bg-[#EEF2E4]/65 px-3 py-2">
                    {n.message}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </div>

      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
    </DevoteeShell>
  );
}
