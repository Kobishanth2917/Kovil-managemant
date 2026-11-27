import { useState } from 'react';
import { Eye } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

export default function AdminBookings() {
  const { t } = useLanguage();
  const { bookings, priests, assignPriestToBooking, updateBookingStatus } = useTempleStore();
  const [viewBooking, setViewBooking] = useState(null);

  return (
    <AdminShell title={t('Booking Management', 'முன்பதிவு மேலாண்மை')}>
      <Card surface="white" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EDE0C8] text-xs uppercase text-[#806F63]">
                <th className="py-3 pr-4">Booking ID</th>
                <th className="py-3 pr-4">Devotee</th>
                <th className="py-3 pr-4">Pooja & Time</th>
                <th className="py-3 pr-4">Assigned Priest</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE0C8]/70">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="py-3.5 pr-4 font-medium">{b.id}</td>
                  <td className="py-3.5 pr-4">
                    <p>{b.devoteeName}</p>
                    <p className="text-xs text-[#806F63]">{b.phone}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium">{b.poojaName}</p>
                    <p className="text-xs text-[#806F63]">
                      {b.date} • {b.time}
                    </p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <select
                      value={b.priestId}
                      onChange={(e) => assignPriestToBooking(b.id, e.target.value)}
                      className="rounded-lg border border-[#EDE0C8] bg-[#FFFDF7] px-2.5 py-1.5 text-xs"
                    >
                      {priests.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 pr-4">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="py-3.5 text-right space-x-1.5">
                    {b.status === 'Pending' && (
                      <Button
                        variant="sage"
                        size="sm"
                        onClick={() => updateBookingStatus(b.id, 'Accepted')}
                      >
                        Approve
                      </Button>
                    )}
                    {b.status !== 'Cancelled' && b.status !== 'Completed' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateBookingStatus(b.id, 'Cancelled', 'Cancelled by Admin')}
                      >
                        Cancel
                      </Button>
                    )}
                    <button
                      type="button"
                      onClick={() => setViewBooking(b)}
                      className="p-2 rounded-lg text-[#4A3B32] hover:bg-[#FFF5E6] inline-flex align-middle"
                      aria-label="View booking details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        isOpen={Boolean(viewBooking)}
        onClose={() => setViewBooking(null)}
        title={viewBooking ? `${viewBooking.poojaName} (${viewBooking.id})` : ''}
        maxWidth="max-w-md"
      >
        {viewBooking && (
          <div className="space-y-2.5 text-sm">
            <p><strong>Devotee:</strong> {viewBooking.devoteeName} ({viewBooking.phone})</p>
            <p><strong>Email:</strong> {viewBooking.email}</p>
            <p><strong>Schedule:</strong> {viewBooking.date} at {viewBooking.time}</p>
            <p><strong>Priest:</strong> {viewBooking.priestName}</p>
            <p><strong>Amount:</strong> LKR {viewBooking.totalAmount.toLocaleString('en-US')}</p>
            <p className="flex items-center gap-2">
              <strong>Status:</strong> <StatusBadge status={viewBooking.status} />
            </p>
            {viewBooking.specialRequest && (
              <p className="rounded-xl bg-[#FFF5E6] p-3 text-xs">{viewBooking.specialRequest}</p>
            )}
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}
