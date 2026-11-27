import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';

export default function AdminAnnouncements() {
  const { t } = useLanguage();
  const { announcements, saveAnnouncement, toggleAnnouncementPublish, deleteAnnouncement } =
    useTempleStore();

  const [newForm, setNewForm] = useState({
    titleEn: '',
    category: 'Temple Festival Announcement',
    descEn: '',
  });
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newForm.titleEn.trim()) return;
    saveAnnouncement(newForm);
    setNewForm({ titleEn: '', category: 'Temple Festival Announcement', descEn: '' });
  };

  return (
    <AdminShell title={t('Announcement Management', 'அறிவிப்பு மேலாண்மை')}>
      <div className="space-y-6">
        <Card surface="cream" hover={false}>
          <h2 className="font-display text-xl font-semibold text-[#4A3B32] mb-4">
            {t('Publish Announcement', 'புதிய அறிவிப்பு')}
          </h2>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              required
              placeholder="Announcement Title"
              value={newForm.titleEn}
              onChange={(e) => setNewForm({ ...newForm, titleEn: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <select
              value={newForm.category}
              onChange={(e) => setNewForm({ ...newForm, category: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            >
              <option value="Temple Festival Announcement">Temple Festival Announcement</option>
              <option value="Special Pooja Schedule">Special Pooja Schedule</option>
              <option value="Holiday Opening Hours">Holiday Opening Hours</option>
            </select>
            <input
              type="text"
              required
              placeholder="Description"
              value={newForm.descEn}
              onChange={(e) => setNewForm({ ...newForm, descEn: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <Button type="submit" variant="primary" size="sm">
              <Plus className="w-4 h-4" />
              Publish
            </Button>
          </form>
        </Card>

        <div className="space-y-3">
          {announcements.map((a) => (
            <Card key={a.id} surface="white" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <StatusBadge tone={a.published ? 'sage' : 'neutral'}>
                    {a.published ? 'Published' : 'Unpublished'}
                  </StatusBadge>
                  <span className="text-xs text-[#806F63]">{a.category} • {a.date}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#4A3B32]">{a.titleEn}</h3>
                <p className="text-xs text-[#806F63] mt-0.5">{a.descEn}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="outline" size="sm" onClick={() => toggleAnnouncementPublish(a.id)}>
                  {a.published ? 'Unpublish' : 'Publish'}
                </Button>
                <button
                  type="button"
                  onClick={() => setEditItem({ ...a })}
                  className="p-2 rounded-lg text-[#D18E32] hover:bg-[#FFF5E6]"
                  aria-label="Edit announcement"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(a)}
                  className="p-2 rounded-lg text-[#8B4A3E] hover:bg-[#F7EBE8]"
                  aria-label="Delete announcement"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal isOpen={Boolean(editItem)} onClose={() => setEditItem(null)} title="Edit Announcement" maxWidth="max-w-md">
        {editItem && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveAnnouncement(editItem);
              setEditItem(null);
            }}
            className="space-y-4"
          >
            <input
              type="text"
              required
              value={editItem.titleEn}
              onChange={(e) => setEditItem({ ...editItem, titleEn: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
            />
            <textarea
              rows={3}
              required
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
            <p className="text-sm text-[#806F63]">Delete announcement <strong className="text-[#4A3B32]">{deleteTarget.titleEn}</strong>?</p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button
                variant="primary"
                className="bg-[#8B4A3E] border-[#8B4A3E]"
                onClick={() => {
                  deleteAnnouncement(deleteTarget.id);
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
