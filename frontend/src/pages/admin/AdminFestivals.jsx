import { useState } from 'react';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

export default function AdminFestivals() {
  const { t } = useLanguage();
  const { festivals, saveFestival, deleteFestival } = useTempleStore();

  const [newForm, setNewForm] = useState({
    nameEn: '',
    nameTa: '',
    dateEn: '',
    descEn: '',
    tamilMonth: 'தை',
  });
  const [editItem, setEditItem] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newForm.nameEn.trim()) return;
    saveFestival({
      ...newForm,
      dateTa: newForm.dateEn,
      descTa: newForm.descEn,
    });
    setNewForm({ nameEn: '', nameTa: '', dateEn: '', descEn: '', tamilMonth: 'தை' });
  };

  return (
    <AdminShell title={t('Festival Management', 'திருவிழா மேலாண்மை')}>
      <div className="space-y-6">
        <Card surface="cream" hover={false}>
          <h2 className="font-display text-xl font-semibold text-[#4A3B32] mb-4">
            {t('Add Festival', 'புதிய திருவிழா சேர்க்க')}
          </h2>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              type="text"
              required
              placeholder="Festival Name"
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
              type="text"
              required
              placeholder="Date (e.g. May 05, 2027)"
              value={newForm.dateEn}
              onChange={(e) => setNewForm({ ...newForm, dateEn: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Short description"
              value={newForm.descEn}
              onChange={(e) => setNewForm({ ...newForm, descEn: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <Button type="submit" variant="primary" size="sm">
              <Plus className="w-4 h-4" />
              Add Festival
            </Button>
          </form>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {festivals.map((f) => (
            <Card key={f.id} surface="white" className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#D18E32]">{f.dateEn}</span>
                <h3 className="font-display text-xl font-semibold text-[#4A3B32]">{f.nameEn}</h3>
                <p className="font-tamil text-xs text-[#806F63]">{f.nameTa}</p>
                <p className="mt-2 text-xs text-[#806F63]">{f.descEn}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setViewItem(f)}
                  className="p-2 rounded-lg text-[#4A3B32] hover:bg-[#FFF5E6]"
                  aria-label="View festival"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditItem({ ...f })}
                  className="p-2 rounded-lg text-[#D18E32] hover:bg-[#FFF5E6]"
                  aria-label="Edit festival"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(f)}
                  className="p-2 rounded-lg text-[#8B4A3E] hover:bg-[#F7EBE8]"
                  aria-label="Delete festival"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal isOpen={Boolean(viewItem)} onClose={() => setViewItem(null)} title={viewItem?.nameEn} maxWidth="max-w-md">
        {viewItem && (
          <div className="space-y-3 text-sm">
            <img src={viewItem.image} alt={viewItem.nameEn} className="w-full h-44 object-cover rounded-xl" />
            <p className="font-tamil text-[#D18E32]">{viewItem.nameTa}</p>
            <p><strong>Date:</strong> {viewItem.dateEn}</p>
            <p className="text-[#806F63]">{viewItem.descEn}</p>
          </div>
        )}
      </Modal>

      <Modal isOpen={Boolean(editItem)} onClose={() => setEditItem(null)} title="Edit Festival" maxWidth="max-w-md">
        {editItem && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveFestival(editItem);
              setEditItem(null);
            }}
            className="space-y-4"
          >
            <input
              type="text"
              required
              value={editItem.nameEn}
              onChange={(e) => setEditItem({ ...editItem, nameEn: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={editItem.dateEn}
              onChange={(e) => setEditItem({ ...editItem, dateEn: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
            />
            <textarea
              rows={3}
              value={editItem.descEn}
              onChange={(e) => setEditItem({ ...editItem, descEn: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEditItem(null)}>Cancel</Button>
              <Button type="submit" variant="primary">Save</Button>
            </div>
          </form>
        )}
      </Modal>

      <Modal isOpen={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Confirm Delete" maxWidth="max-w-sm">
        {deleteTarget && (
          <div className="space-y-4">
            <p className="text-sm text-[#806F63]">
              Delete festival <strong className="text-[#4A3B32]">{deleteTarget.nameEn}</strong>?
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button
                variant="primary"
                className="bg-[#8B4A3E] border-[#8B4A3E]"
                onClick={() => {
                  deleteFestival(deleteTarget.id);
                  setDeleteTarget(null);
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminShell>
  );
}
