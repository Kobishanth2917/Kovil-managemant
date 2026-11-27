import { useState } from 'react';
import {
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  Inbox,
  PlayCircle,
  User,
  X,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import DashboardLayout from '../../layouts/DashboardLayout';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

export default function PriestShell({ title, children }) {
  const { t } = useLanguage();
  const { bookings, notifications } = useTempleStore();

  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const unreadNotifs = notifications.filter((n) => n.targetRole === 'PRIEST' && !n.read).length;

  const navItems = [
    { to: '/priest/dashboard', end: true, label: t("Today's Poojas", 'இன்றைய பூஜைகள்'), icon: Flame },
    {
      to: '/priest/requests',
      label: t('Pending Requests', 'நிலுவை வேண்டுகோள்கள்'),
      icon: Inbox,
      badge: pendingCount,
    },
    { to: '/priest/schedule', label: t('Schedule', 'இன்றைய அட்டவணை'), icon: Calendar },
    { to: '/priest/completed', label: t('Completed Poojas', 'நிறைவடைந்த பூஜைகள்'), icon: CheckCircle2 },
    {
      to: '/priest/notifications',
      label: t('Notifications', 'அறிவிப்புகள்'),
      icon: Bell,
      badge: unreadNotifs,
    },
    { to: '/priest/profile', label: t('Profile', 'சுயவிவரம்'), icon: User },
  ];

  return (
    <DashboardLayout
      title={title || t('Priest Sannadhi Portal', 'அர்ச்சகர் பணிப் பலகை')}
      roleLabel={t('Priest', 'அர்ச்சகர்')}
      navItems={navItems}
    >
      {children}
    </DashboardLayout>
  );
}

export function PriestRequestList({ items }) {
  const { t } = useLanguage();
  const { updateBookingStatus } = useTempleStore();
  const [detailBooking, setDetailBooking] = useState(null);
  const [completeModalBooking, setCompleteModalBooking] = useState(null);
  const [priestNote, setPriestNote] = useState('');

  const handleOpenComplete = (booking) => {
    setPriestNote(booking.priestNote || '');
    setCompleteModalBooking(booking);
  };

  const handleConfirmComplete = (e) => {
    e.preventDefault();
    if (!completeModalBooking) return;
    updateBookingStatus(
      completeModalBooking.id,
      'Completed',
      priestNote.trim() || 'Ritual performed and prasad ready.'
    );
    setCompleteModalBooking(null);
    setPriestNote('');
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((b) => (
          <Card key={b.id} surface="white" className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-[#806F63]">{b.id}</span>
                  <h3 className="font-display text-xl font-semibold text-[#4A3B32]">
                    {b.poojaName}
                  </h3>
                </div>
                <StatusBadge status={b.status} />
              </div>

              <div className="mt-3 space-y-1.5 text-sm text-[#806F63]">
                <p>
                  <strong className="font-medium text-[#4A3B32]">{t('Devotee:', 'பக்தர்:')}</strong>{' '}
                  {b.devoteeName} ({b.people} {t('persons', 'நபர்')})
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D18E32]" />
                  {b.date} • {b.time}
                </p>
                {b.specialRequest && (
                  <p className="rounded-xl bg-[#FFF5E6]/75 border border-[#EDE0C8] px-3 py-2 text-xs text-[#4A3B32]">
                    {b.specialRequest}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[#EDE0C8] flex flex-wrap items-center gap-2">
              {b.status === 'Pending' && (
                <>
                  <Button
                    variant="sage"
                    size="sm"
                    onClick={() => updateBookingStatus(b.id, 'Accepted')}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {t('Accept', 'ஏற்க')}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateBookingStatus(b.id, 'Cancelled', 'Rejected by priest')}
                  >
                    <X className="w-3.5 h-3.5" />
                    {t('Reject', 'நிராகரி')}
                  </Button>
                </>
              )}

              {b.status === 'Accepted' && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => updateBookingStatus(b.id, 'In Progress')}
                >
                  <PlayCircle className="w-3.5 h-3.5 text-[#D18E32]" />
                  {t('Start Pooja', 'தொடங்கு')}
                </Button>
              )}

              {(b.status === 'Accepted' || b.status === 'In Progress') && (
                <Button variant="primary" size="sm" onClick={() => handleOpenComplete(b)}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t('Mark Completed', 'நிறைவு செய்')}
                </Button>
              )}

              <Button variant="ghost" size="sm" onClick={() => setDetailBooking(b)}>
                {t('View Details', 'விவரம்')}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={Boolean(detailBooking)}
        onClose={() => setDetailBooking(null)}
        title={detailBooking ? `${detailBooking.poojaName} (${detailBooking.id})` : ''}
        maxWidth="max-w-md"
      >
        {detailBooking && (
          <div className="space-y-3 text-sm">
            <p><strong>Devotee:</strong> {detailBooking.devoteeName}</p>
            <p><strong>Phone:</strong> {detailBooking.phone}</p>
            <p><strong>Date & Time:</strong> {detailBooking.date} at {detailBooking.time}</p>
            <p><strong>Persons:</strong> {detailBooking.people}</p>
            <p className="flex items-center gap-2">
              <strong>Status:</strong> <StatusBadge status={detailBooking.status} />
            </p>
            {detailBooking.specialRequest && (
              <p className="rounded-xl bg-[#FFF5E6] p-3 text-xs">
                <strong>Sankalpam Request:</strong> {detailBooking.specialRequest}
              </p>
            )}
          </div>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(completeModalBooking)}
        onClose={() => setCompleteModalBooking(null)}
        title={t('Complete Pooja & Notify Devotee', 'பூஜை நிறைவு')}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleConfirmComplete} className="space-y-4">
          <p className="text-sm text-[#806F63]">
            {t('Confirm completion for', 'நிறைவு செய்யப்படும் பூஜை:')}{' '}
            <strong className="text-[#4A3B32]">
              {completeModalBooking?.poojaName} ({completeModalBooking?.devoteeName})
            </strong>
          </p>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
              {t('Priest Note (Optional)', 'அர்ச்சகர் குறிப்பு (விருப்பம்)')}
            </label>
            <textarea
              rows={3}
              value={priestNote}
              onChange={(e) => setPriestNote(e.target.value)}
              placeholder={t(
                'Archana performed; prasad ready for collection.',
                'அர்ச்சனை நிறைவுற்றது; பிரசாதம் தயாராக உள்ளது.'
              )}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setCompleteModalBooking(null)}>
              {t('Cancel', 'ரத்து')}
            </Button>
            <Button type="submit" variant="primary">
              {t('Confirm Completed', 'நிறைவு செய்')}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
