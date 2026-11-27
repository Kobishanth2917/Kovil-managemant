import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

export default function AdminPriests() {
  const { t } = useLanguage();
  const { priests, savePriest, togglePriestActive, deletePriest } = useTempleStore();

  const [newForm, setNewForm] = useState({ name: '', specialty: '', phone: '', duty: '' });
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newForm.name.trim()) return;
    savePriest(newForm);
    setNewForm({ name: '', specialty: '', phone: '', duty: '' });
  };

  return (
    <AdminShell title={t('Priest Management', 'அர்ச்சகர் மேலாண்மை')}>
      <div className="space-y-6">
        <Card surface="cream" hover={false}>
          <h2 className="font-display text-xl font-semibold text-[#4A3B32] mb-4">
            {t('Add Priest', 'புதிய அர்ச்சகர் சேர்க்க')}
          </h2>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            <input
              type="text"
              required
              placeholder="Priest Name"
              value={newForm.name}
              onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Specialty"
              value={newForm.specialty}
              onChange={(e) => setNewForm({ ...newForm, specialty: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Phone"
              value={newForm.phone}
              onChange={(e) => setNewForm({ ...newForm, phone: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Assigned Duty"
              value={newForm.duty}
              onChange={(e) => setNewForm({ ...newForm, duty: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <Button type="submit" variant="primary" size="sm">
              <Plus className="w-4 h-4" />
              Add Priest
            </Button>
          </form>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {priests.map((p) => (
            <Card key={p.id} surface="white" className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#4A3B32]">{p.name}</h3>
                <p className="text-xs font-medium text-[#D18E32] mt-0.5">{p.specialty}</p>
                <p className="text-xs text-[#806F63] mt-1">{p.duty}</p>
                <p className="text-xs text-[#806F63] mt-1">{p.phone}</p>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <button type="button" onClick={() => togglePriestActive(p.id)}>
                  <StatusBadge tone={p.active ? 'sage' : 'neutral'}>
                    {p.active ? 'Active' : 'Inactive'}
                  </StatusBadge>
                </button>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setEditItem({ ...p })}
                    className="p-1.5 rounded-lg text-[#D18E32] hover:bg-[#FFF5E6]"
                    aria-label="Edit priest"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(p)}
                    className="p-1.5 rounded-lg text-[#8B4A3E] hover:bg-[#F7EBE8]"
                    aria-label="Delete priest"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal isOpen={Boolean(editItem)} onClose={() => setEditItem(null)} title="Edit Priest" maxWidth="max-w-md">
        {editItem && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              savePriest(editItem);
              setEditItem(null);
            }}
            className="space-y-4"
          >
            <input
              type="text"
              required
              value={editItem.name}
              onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              value={editItem.specialty}
              onChange={(e) => setEditItem({ ...editItem, specialty: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              value={editItem.duty}
              onChange={(e) => setEditItem({ ...editItem, duty: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEditItem(null)}>Cancel</Button>
              <Button type="submit" variant="primary">Save</Button>
            </div>
          </form>
        )}
      </Modal>

      <Modal isOpen={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Confirm Remove" maxWidth="max-w-sm">
        {deleteTarget && (
          <div className="space-y-4">
            <p className="text-sm text-[#806F63]">Remove <strong className="text-[#4A3B32]">{deleteTarget.name}</strong> from active list?</p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button
                variant="primary"
                className="bg-[#8B4A3E] border-[#8B4A3E]"
                onClick={() => {
                  deletePriest(deleteTarget.id);
                  setDeleteTarget(null);
                }}
              >
                Remove
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}
