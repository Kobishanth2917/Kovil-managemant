import { CalendarCheck, HeartHandshake, History, User } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import DashboardLayout from '../../layouts/DashboardLayout';

export default function DevoteeShell({ title, children }) {
  const { t } = useLanguage();
  const { currentUser, bookings } = useTempleStore();

  const devoteeId = currentUser?.id || 'dev-1';
  const upcomingCount = bookings.filter(
    (b) =>
      (b.devoteeId === devoteeId || b.devoteeName === currentUser?.name) &&
      b.status !== 'Completed' &&
      b.status !== 'Cancelled'
  ).length;

  const navItems = [
    { to: '/devotee/dashboard', end: true, label: t('Dashboard', 'முகப்பு'), icon: CalendarCheck },
    { to: '/devotee/bookings', label: t('My Bookings', 'எனது முன்பதிவுகள்'), icon: History, badge: upcomingCount },
    { to: '/devotee/donations', label: t('Donation History', 'நன்கொடை வரலாறு'), icon: HeartHandshake },
    { to: '/devotee/profile', label: t('Profile', 'சுயவிவரம்'), icon: User },
  ];

  return (
    <DashboardLayout
      title={title || t('Devotee Portal', 'பக்தர் பலகை')}
      roleLabel={t('Devotee', 'பக்தர்')}
      navItems={navItems}
    >
      {children}
    </DashboardLayout>
  );
}
