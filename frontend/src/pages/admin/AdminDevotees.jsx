import { useState } from 'react';
import { Eye } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

export default function AdminDevotees() {
  const { t } = useLanguage();
  const { devotees, toggleDevoteeActive } = useTempleStore();
  const [viewItem, setViewItem] = useState(null);

  return (
    <AdminShell title={t('Devotee Management', 'பக்தர் மேலாண்மை')}>
      <Card surface="white" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EDE0C8] text-xs uppercase text-[#806F63]">
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Contact</th>
                <th className="py-3 pr-4">Nakshatram</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE0C8]/70">
              {devotees.map((d) => (
                <tr key={d.id}>
                  <td className="py-3.5 pr-4 font-medium">{d.name}</td>
                  <td className="py-3.5 pr-4 text-xs text-[#806F63]">
                    <p>{d.email}</p>
                    <p>{d.phone}</p>
                  </td>
                  <td className="py-3.5 pr-4">{d.nakshatram}</td>
                  <td className="py-3.5 pr-4">
                    <StatusBadge tone={d.active ? 'sage' : 'neutral'}>
                      {d.active ? 'Active' : 'Inactive'}
                    </StatusBadge>
                  </td>
                  <td className="py-3.5 text-right space-x-2">
                    <Button variant="outline" size="sm" onClick={() => toggleDevoteeActive(d.id)}>
                      {d.active ? 'Deactivate' : 'Activate'}
                    </Button>
                    <button
                      type="button"
                      onClick={() => setViewItem(d)}
                      className="p-2 rounded-lg text-[#4A3B32] hover:bg-[#FFF5E6] inline-flex align-middle"
                      aria-label="View devotee"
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

      <Modal isOpen={Boolean(viewItem)} onClose={() => setViewItem(null)} title={viewItem?.name} maxWidth="max-w-sm">
        {viewItem && (
          <div className="space-y-2 text-sm">
            <p><strong>Email:</strong> {viewItem.email}</p>
            <p><strong>Phone:</strong> {viewItem.phone}</p>
            <p><strong>Gotram:</strong> {viewItem.gotram}</p>
            <p><strong>Nakshatram:</strong> {viewItem.nakshatram}</p>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}
