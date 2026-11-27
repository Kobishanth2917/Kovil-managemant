import { useState } from 'react';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

export default function AdminPoojas() {
  const { t } = useLanguage();
  const { poojas, savePooja, deletePooja } = useTempleStore();

  const [newForm, setNewForm] = useState({
    nameEn: '',
    nameTa: '',
    price: 1500,
    durationEn: '30 mins',
    descEn: '',
  });
  const [editItem, setEditItem] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newForm.nameEn.trim()) return;
    savePooja({ ...newForm, price: Number(newForm.price) || 500 });
    setNewForm({ nameEn: '', nameTa: '', price: 1500, durationEn: '30 mins', descEn: '' });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editItem) return;
    savePooja({ ...editItem, price: Number(editItem.price) || 500 });
    setEditItem(null);
  };

  return (
    <AdminShell title={t('Pooja Management', 'பூஜை மேலாண்மை')}>
      <div className="space-y-6">
        <Card surface="cream" hover={false}>
          <h2 className="font-display text-xl font-semibold text-[#4A3B32] mb-4">
            {t('Add New Pooja / Seva', 'புதிய பூஜை சேர்க்க')}
          </h2>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              type="text"
              required
              placeholder="Pooja Name (English)"
              value={newForm.nameEn}
              onChange={(e) => setNewForm({ ...newForm, nameEn: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Tamil Name"
              value={newForm.nameTa}
              onChange={(e) => setNewForm({ ...newForm, nameTa: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <input
              type="number"
              min="100"
              placeholder="Price (LKR)"
              value={newForm.price}
              onChange={(e) => setNewForm({ ...newForm, price: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Duration (e.g. 30 mins)"
              value={newForm.durationEn}
              onChange={(e) => setNewForm({ ...newForm, durationEn: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <Button type="submit" variant="primary" size="sm">
              <Plus className="w-4 h-4" />
              {t('Add Pooja', 'சேர்க்க')}
            </Button>
          </form>
        </Card>

        <Card surface="white" hover={false}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#EDE0C8] text-xs uppercase text-[#806F63]">
                  <th className="py-3 pr-4">Pooja</th>
                  <th className="py-3 pr-4">Duration</th>
                  <th className="py-3 pr-4">Price (LKR)</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE0C8]/70">
                {poojas.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-[#4A3B32]">{p.nameEn}</p>
                      <p className="font-tamil text-xs text-[#806F63]">{p.nameTa}</p>
                    </td>
                    <td className="py-3.5 pr-4">{p.durationEn}</td>
                    <td className="py-3.5 pr-4 font-semibold">
                      LKR {Number(p.price).toLocaleString('en-US')}
                    </td>
                    <td className="py-3.5 pr-4">
                      <button
                        type="button"
                        onClick={() => savePooja({ id: p.id, available: p.available === false })}
                      >
                        <StatusBadge tone={p.available !== false ? 'sage' : 'neutral'}>
                          {p.available !== false ? 'Active' : 'Inactive'}
                        </StatusBadge>
                      </button>
                    </td>
                    <td className="py-3.5 text-right space-x-1">
                      <button
                        type="button"
                        onClick={() => setViewItem(p)}
                        className="p-2 rounded-lg text-[#4A3B32] hover:bg-[#FFF5E6]"
                        aria-label="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditItem({ ...p })}
                        className="p-2 rounded-lg text-[#D18E32] hover:bg-[#FFF5E6]"
                        aria-label="Edit pooja"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(p)}
                        className="p-2 rounded-lg text-[#8B4A3E] hover:bg-[#F7EBE8]"
                        aria-label="Delete pooja"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* View Modal */}
      <Modal
        isOpen={Boolean(viewItem)}
        onClose={() => setViewItem(null)}
        title={viewItem?.nameEn}
        maxWidth="max-w-md"
      >
        {viewItem && (
          <div className="space-y-3 text-sm">
            <p className="font-tamil text-[#D18E32] font-medium">{viewItem.nameTa}</p>
            <p><strong>Price:</strong> LKR {Number(viewItem.price).toLocaleString('en-US')}</p>
            <p><strong>Duration:</strong> {viewItem.durationEn}</p>
            <p className="text-[#806F63]">{viewItem.descEn}</p>
          </div>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={Boolean(editItem)}
        onClose={() => setEditItem(null)}
        title={t('Edit Pooja', 'பூஜையைத் திருத்து')}
        maxWidth="max-w-md"
      >
        {editItem && (
          <form onSubmit={handleSaveEdit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#806F63] mb-1">
                English Name
              </label>
              <input
                type="text"
                required
                value={editItem.nameEn}
                onChange={(e) => setEditItem({ ...editItem, nameEn: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#806F63] mb-1">
                  Price (LKR)
                </label>
                <input
                  type="number"
                  required
                  value={editItem.price}
                  onChange={(e) => setEditItem({ ...editItem, price: e.target.value })}
                  className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#806F63] mb-1">
                  Duration
                </label>
                <input
                  type="text"
                  value={editItem.durationEn}
                  onChange={(e) => setEditItem({ ...editItem, durationEn: e.target.value })}
                  className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#806F63] mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={editItem.descEn}
                onChange={(e) => setEditItem({ ...editItem, descEn: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEditItem(null)}>Cancel</Button>
              <Button type="submit" variant="primary">Save Changes</Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title={t('Confirm Delete', 'நீக்கத்தை உறுதி செய்க')}
        maxWidth="max-w-sm"
      >
        {deleteTarget && (
          <div className="space-y-4">
            <p className="text-sm text-[#806F63]">
              Are you sure you want to remove <strong className="text-[#4A3B32]">{deleteTarget.nameEn}</strong> from the pooja catalog?
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button
                variant="primary"
                className="bg-[#8B4A3E] border-[#8B4A3E] hover:bg-[#733B31]"
                onClick={() => {
                  deletePooja(deleteTarget.id);
                  setDeleteTarget(null);
                }}
              >
                Delete Pooja
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}
