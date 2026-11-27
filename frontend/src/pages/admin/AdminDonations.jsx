import { useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

export default function AdminDonations() {
  const { t } = useLanguage();
  const { donations } = useTempleStore();
  const [viewItem, setViewItem] = useState(null);

  const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);

  const handleExportCsv = () => {
    const header = 'ReceiptNo,Donor,Purpose,AmountLKR,Date\n';
    const rows = donations
      .map((d) => `${d.receiptNo},"${d.donorName}","${d.purpose}",${d.amount},${d.date}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'koovil-donations-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell title={t('Donation Management', 'நன்கொடை மேலாண்மை')}>
      <Card surface="cream" hover={false} className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#806F63]">
            Total Donations Recorded
          </p>
          <p className="font-display text-3xl font-semibold text-[#B8731B] mt-0.5">
            LKR {totalAmount.toLocaleString('en-US')}
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={handleExportCsv}>
          <Download className="w-4 h-4" />
          Export CSV Report
        </Button>
      </Card>

      <Card surface="white" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EDE0C8] text-xs uppercase text-[#806F63]">
                <th className="py-3 pr-4">Receipt</th>
                <th className="py-3 pr-4">Donor</th>
                <th className="py-3 pr-4">Purpose</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Amount</th>
                <th className="py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE0C8]/70">
              {donations.map((d) => (
                <tr key={d.id}>
                  <td className="py-3.5 pr-4 font-medium">{d.receiptNo}</td>
                  <td className="py-3.5 pr-4">{d.donorName}</td>
                  <td className="py-3.5 pr-4">
                    <StatusBadge tone="gold">{d.purpose}</StatusBadge>
                  </td>
                  <td className="py-3.5 pr-4 text-[#806F63]">{d.date}</td>
                  <td className="py-3.5 pr-4 font-semibold text-[#B8731B]">
                    LKR {d.amount.toLocaleString('en-US')}
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setViewItem(d)}
                      className="p-2 rounded-lg text-[#4A3B32] hover:bg-[#FFF5E6]"
                      aria-label="View donation"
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

      <Modal isOpen={Boolean(viewItem)} onClose={() => setViewItem(null)} title={viewItem?.receiptNo} maxWidth="max-w-sm">
        {viewItem && (
          <div className="space-y-2 text-sm">
            <p><strong>Donor:</strong> {viewItem.donorName}</p>
            <p><strong>Email:</strong> {viewItem.email}</p>
            <p><strong>Phone:</strong> {viewItem.phone}</p>
            <p><strong>Purpose:</strong> {viewItem.purpose}</p>
            <p><strong>Date:</strong> {viewItem.date}</p>
            <p><strong>Amount:</strong> LKR {viewItem.amount.toLocaleString('en-US')}</p>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}
