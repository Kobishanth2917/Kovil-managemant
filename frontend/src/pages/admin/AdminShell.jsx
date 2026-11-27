import {
  Bell,
  Calendar,
  CalendarDays,
  Flame,
  HeartHandshake,
  Image as ImageIcon,
  LayoutDashboard,
  UserCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import DashboardLayout from '../../layouts/DashboardLayout';

export default function AdminShell({ title, children }) {
  const { t } = useLanguage();
  const { bookings } = useTempleStore();

  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;

  const navItems = [
    { to: '/admin/dashboard', end: true, label: t('Dashboard', 'முகப்பு'), icon: LayoutDashboard },
    { to: '/admin/poojas', label: t('Poojas', 'பூஜைகள்'), icon: Flame },
    {
      to: '/admin/bookings',
      label: t('Bookings', 'முன்பதிவுகள்'),
      icon: CalendarDays,
      badge: pendingCount,
    },
    { to: '/admin/festivals', label: t('Festivals', 'திருவிழாக்கள்'), icon: Calendar },
    { to: '/admin/gallery', label: t('Gallery', 'புகைப்படங்கள்'), icon: ImageIcon },
    { to: '/admin/announcements', label: t('Announcements', 'அறிவிப்புகள்'), icon: Bell },
    { to: '/admin/priests', label: t('Priests', 'அர்ச்சகர்கள்'), icon: UserCheck },
    { to: '/admin/devotees', label: t('Devotees', 'பக்தர்கள்'), icon: Users },
    { to: '/admin/donations', label: t('Donations', 'நன்கொடைகள்'), icon: HeartHandshake },
  ];

  return (
    <DashboardLayout
      title={title || t('Temple Administration', 'ஆலய நிர்வாகப் பலகை')}
      roleLabel={t('Admin', 'நிர்வாகி')}
      navItems={navItems}
    >
      {children}
    </DashboardLayout>
  );
}
