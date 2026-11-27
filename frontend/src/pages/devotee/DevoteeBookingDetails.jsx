import { ArrowLeft, Calendar, Clock, User, XCircle } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import DevoteeShell from './DevoteeShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import BookingStatusStepper from '../../components/BookingStatusStepper';

export default function DevoteeBookingDetails() {
  const { id } = useParams();
  const { t } = useLanguage();
  const { bookings, updateBookingStatus } = useTempleStore();

  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <DevoteeShell title={t('Booking Details', 'முன்பதிவு விவரம்')}>
        <Card surface="cream" hover={false} className="text-center py-12 space-y-4">
          <p className="text-base font-medium text-[#4A3B32]">
            {t('Booking not found.', 'முன்பதிவு கிடைக்கவில்லை.')}
          </p>
          <Button to="/devotee/bookings" variant="primary" size="sm">
            <ArrowLeft className="w-4 h-4" />
            {t('Back to My Bookings', 'முன்பதிவுகளுக்குத் திரும்பு')}
          </Button>
        </Card>
      </DevoteeShell>
    );
  }

  const canCancel = booking.status === 'Pending' || booking.status === 'Accepted';

  return (
    <DevoteeShell title={`${t('Booking', 'முன்பதிவு')} ${booking.id}`}>
      <div className="mb-5">
        <Button to="/devotee/bookings" variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4" />
          {t('Back to My Bookings', 'முன்பதிவுகளுக்குத் திரும்பு')}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card surface="white" hover={false} className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[#806F63]">{booking.id}</span>
              <h2 className="font-display text-3xl font-semibold text-[#4A3B32]">
                {booking.poojaName}
              </h2>
            </div>
            <StatusBadge status={booking.status} />
          </div>

          <div className="rounded-2xl bg-[#FFF5E6]/70 border border-[#EDE0C8] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-3">
              {t('Live Ritual Status', 'பூஜை நிலை')}
            </p>
            <BookingStatusStepper status={booking.status} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl border border-[#EDE0C8] p-4 space-y-1">
              <p className="text-xs text-[#806F63] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D18E32]" />
                {t('Scheduled Date', 'தேதி')}
              </p>
              <p className="font-medium text-[#4A3B32]">{booking.date}</p>
            </div>
            <div className="rounded-xl border border-[#EDE0C8] p-4 space-y-1">
              <p className="text-xs text-[#806F63] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D18E32]" />
                {t('Time Slot', 'நேரம்')}
              </p>
              <p className="font-medium text-[#4A3B32]">{booking.time}</p>
            </div>
            <div className="rounded-xl border border-[#EDE0C8] p-4 space-y-1">
              <p className="text-xs text-[#806F63] flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#D18E32]" />
                {t('Assigned Priest', 'அர்ச்சகர்')}
              </p>
              <p className="font-medium text-[#4A3B32]">{booking.priestName}</p>
            </div>
            <div className="rounded-xl border border-[#EDE0C8] p-4 space-y-1">
              <p className="text-xs text-[#806F63]">{t('Offering Amount', 'கட்டணம்')}</p>
              <p className="font-semibold text-[#B8731B]">
                LKR {booking.totalAmount.toLocaleString('en-US')}
              </p>
            </div>
          </div>

          {booking.specialRequest && (
            <div className="rounded-xl bg-[#FFF5E6]/50 border border-[#EDE0C8] p-4 text-sm">
              <p className="text-xs font-semibold uppercase text-[#806F63] mb-1">
                {t('Devotee Sankalpam / Request', 'பக்தர் வேண்டுகோள்')}
              </p>
              <p className="text-[#4A3B32]">{booking.specialRequest}</p>
            </div>
          )}

          {booking.priestNote && (
            <div className="rounded-xl bg-[#EEF2E4]/75 border border-[#A8B58A]/50 p-4 text-sm">
              <p className="text-xs font-semibold uppercase text-[#53623A] mb-1">
                {t('Priest Note', 'அர்ச்சகர் குறிப்பு')}
              </p>
              <p className="text-[#4A3B32]">{booking.priestNote}</p>
              {booking.completedAt && (
                <p className="mt-1 text-xs text-[#806F63]">Completed at: {booking.completedAt}</p>
              )}
            </div>
          )}
        </Card>

        <Card surface="cream" hover={false} className="lg:col-span-4 space-y-5 h-fit">
          <h3 className="font-display text-xl font-semibold text-[#4A3B32]">
            {t('Devotee & Receipt Summary', 'பக்தர் & இரசீது விவரம்')}
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#806F63]">Devotee</span>
              <span className="font-medium">{booking.devoteeName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#806F63]">Phone</span>
              <span>{booking.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#806F63]">People</span>
              <span>{booking.people}</span>
            </div>
          </div>

          {canCancel && (
            <Button
              variant="outline"
              size="md"
              className="w-full border-[#D9B6AF] text-[#8B4A3E] hover:bg-[#F7EBE8]"
              onClick={() => updateBookingStatus(booking.id, 'Cancelled', 'Cancelled by devotee')}
            >
              <XCircle className="w-4 h-4" />
              {t('Cancel Booking', 'முன்பதிவை ரத்து செய்')}
            </Button>
          )}
        </Card>
      </div>
    </DevoteeShell>
  );
}
