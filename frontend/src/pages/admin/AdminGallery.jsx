import { useState } from 'react';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import { TEMPLE_IMAGES } from '../../data/templeData';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import AdminShell from './AdminShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

export default function AdminGallery() {
  const { t } = useLanguage();
  const { gallery, saveGalleryItem, deleteGalleryItem } = useTempleStore();

  const [newForm, setNewForm] = useState({
    titleEn: '',
    category: 'Temple',
    captionEn: '',
    imageKey: 'heroGopuram',
  });
  const [editItem, setEditItem] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newForm.titleEn.trim()) return;
    saveGalleryItem({
      titleEn: newForm.titleEn,
      category: newForm.category,
      captionEn: newForm.captionEn,
      image: TEMPLE_IMAGES[newForm.imageKey] || TEMPLE_IMAGES.heroGopuram,
    });
    setNewForm({ titleEn: '', category: 'Temple', captionEn: '', imageKey: 'heroGopuram' });
  };

  return (
    <AdminShell title={t('Gallery Management', 'புகைப்பட மேலாண்மை')}>
      <div className="space-y-6">
        <Card surface="cream" hover={false}>
          <h2 className="font-display text-xl font-semibold text-[#4A3B32] mb-4">
            {t('Add Gallery Photo', 'புதிய புகைப்படம் சேர்க்க')}
          </h2>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              type="text"
              required
              placeholder="Photo Title"
              value={newForm.titleEn}
              onChange={(e) => setNewForm({ ...newForm, titleEn: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <select
              value={newForm.category}
              onChange={(e) => setNewForm({ ...newForm, category: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            >
              <option value="Temple">Temple</option>
              <option value="Festivals">Festivals</option>
              <option value="Pooja">Pooja</option>
              <option value="Events">Events</option>
            </select>
            <select
              value={newForm.imageKey}
              onChange={(e) => setNewForm({ ...newForm, imageKey: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            >
              <option value="heroGopuram">Rajagopuram Sunrise</option>
              <option value="aboutMandapam">Stone Mandapam</option>
              <option value="festivalTher">Temple Chariot</option>
              <option value="festivalKarthigai">Oil Lamps</option>
              <option value="poojaOfferings">Pooja Offerings</option>
              <option value="galleryTank">Temple Tank</option>
            </select>
            <input
              type="text"
              placeholder="Caption"
              value={newForm.captionEn}
              onChange={(e) => setNewForm({ ...newForm, captionEn: e.target.value })}
              className="rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3 py-2 text-sm"
            />
            <Button type="submit" variant="primary" size="sm">
              <Plus className="w-4 h-4" />
              Add Photo
            </Button>
          </form>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {gallery.map((g) => (
            <Card key={g.id} surface="white" padding="p-3">
              <img src={g.image} alt={g.titleEn} className="h-44 w-full object-cover rounded-xl" />
              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <div>
                  <p className="font-medium text-sm text-[#4A3B32]">{g.titleEn}</p>
                  <p className="text-xs text-[#806F63]">{g.category}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setViewItem(g)}
                    className="p-2 rounded-lg text-[#4A3B32] hover:bg-[#FFF5E6]"
                    aria-label="View photo"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditItem({ ...g })}
                    className="p-2 rounded-lg text-[#D18E32] hover:bg-[#FFF5E6]"
                    aria-label="Edit photo"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(g)}
                    className="p-2 rounded-lg text-[#8B4A3E] hover:bg-[#F7EBE8]"
                    aria-label="Delete photo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal isOpen={Boolean(viewItem)} onClose={() => setViewItem(null)} title={viewItem?.titleEn} maxWidth="max-w-lg">
        {viewItem && (
          <div className="space-y-3 text-sm">
            <img src={viewItem.image} alt={viewItem.titleEn} className="w-full rounded-xl" />
            <p className="text-[#806F63]">{viewItem.captionEn}</p>
          </div>
        )}
      </Modal>

      <Modal isOpen={Boolean(editItem)} onClose={() => setEditItem(null)} title="Edit Photo" maxWidth="max-w-md">
        {editItem && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveGalleryItem(editItem);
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
            <select
              value={editItem.category}
              onChange={(e) => setEditItem({ ...editItem, category: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2 text-sm"
            >
              <option value="Temple">Temple</option>
              <option value="Festivals">Festivals</option>
              <option value="Pooja">Pooja</option>
              <option value="Events">Events</option>
            </select>
            <textarea
              rows={2}
              value={editItem.captionEn}
              onChange={(e) => setEditItem({ ...editItem, captionEn: e.target.value })}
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
            <p className="text-sm text-[#806F63]">Remove <strong className="text-[#4A3B32]">{deleteTarget.titleEn}</strong> from gallery?</p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button
                variant="primary"
                className="bg-[#8B4A3E] border-[#8B4A3E]"
                onClick={() => {
                  deleteGalleryItem(deleteTarget.id);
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
