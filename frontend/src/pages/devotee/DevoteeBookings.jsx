import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import DevoteeShell from './DevoteeShell';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import BookingModal from '../../components/BookingModal';

const STATUS_FILTERS = ['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'];

export default function DevoteeBookings() {
  const { t } = useLanguage();
  const { currentUser, bookings } = useTempleStore();
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);

  const myBookings = bookings.filter(
    (b) => b.devoteeId === (currentUser?.id || 'dev-1') || b.devoteeName === currentUser?.name
  );

  const visibleBookings =
    filter === 'All' ? myBookings : myBookings.filter((b) => b.status === filter);

  return (
    <DevoteeShell title={t('My Bookings', 'எனது பூஜை முன்பதிவுகள்')}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filter === st
                  ? 'bg-[#E8A64A] text-[#FFFDF7]'
                  : 'bg-[#FFF5E6] text-[#4A3B32] border border-[#EDE0C8]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          {t('New Pooja Booking', 'புதிய முன்பதிவு')}
        </Button>
      </div>

      <Card surface="white" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EDE0C8] text-xs uppercase text-[#806F63]">
                <th className="py-3 pr-4">Booking ID</th>
                <th className="py-3 pr-4">Pooja</th>
                <th className="py-3 pr-4">Date & Time</th>
                <th className="py-3 pr-4">Amount</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE0C8]/70">
              {visibleBookings.map((b) => (
                <tr key={b.id}>
                  <td className="py-3.5 pr-4 font-medium">{b.id}</td>
                  <td className="py-3.5 pr-4">{b.poojaName}</td>
                  <td className="py-3.5 pr-4 text-[#806F63]">
                    {b.date} • {b.time}
                  </td>
                  <td className="py-3.5 pr-4 font-medium">
                    LKR {b.totalAmount.toLocaleString('en-US')}
                  </td>
                  <td className="py-3.5 pr-4">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="py-3.5 text-right">
                    <Button to={`/devotee/bookings/${b.id}`} variant="outline" size="sm">
                      {t('View Details', 'விவரம்')}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visibleBookings.length === 0 && (
            <p className="text-center py-8 text-sm text-[#806F63]">
              {t('No bookings found in this category.', 'இந்த நிலையில் முன்பதிவுகள் இல்லை.')}
            </p>
          )}
        </div>
      </Card>

      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </DevoteeShell>
  );
}
