import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import PriestShell from './PriestShell';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function PriestProfile() {
  const { t } = useLanguage();
  const { currentUser, updatePriestProfile } = useTempleStore();
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: currentUser?.name || 'Sivashri K. Subramania Kurukkal',
    phone: currentUser?.phone || '+94 77 412 8890',
    specialty: currentUser?.specialty || 'Agama & Maha Abhishekam',
    duty: currentUser?.duty || 'Morning Kaala Pooja & Abhishekam',
  });

  const handleSave = (e) => {
    e.preventDefault();
    updatePriestProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <PriestShell title={t('Priest Profile', 'அர்ச்சகர் சுயவிவரம்')}>
      <Card surface="white" hover={false} className="max-w-2xl">
        <h2 className="font-display text-2xl font-semibold text-[#4A3B32] mb-5">
          {t('Shivacharyar Profile & Duties', 'அர்ச்சகர் விவரம் & பணிகள்')}
        </h2>

        {saved && (
          <div className="mb-4 rounded-xl bg-[#EEF2E4] border border-[#A8B58A] px-4 py-2.5 text-sm text-[#53623A] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {t('Profile updated.', 'சுயவிவரம் புதுப்பிக்கப்பட்டது.')}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
              {t('Priest Name', 'பெயர்')}
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Phone', 'தொலைபேசி')}
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Agamic Specialty', 'சிறப்புத் துறை')}
              </label>
              <input
                type="text"
                value={form.specialty}
                onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
              {t('Assigned Sannadhi Duty', 'சந்நிதிப் பணி')}
            </label>
            <input
              type="text"
              value={form.duty}
              onChange={(e) => setForm({ ...form, duty: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
            />
          </div>

          <Button type="submit" variant="primary" size="md">
            {t('Save Profile', 'சேமிக்க')}
          </Button>
        </form>
      </Card>
    </PriestShell>
  );
}
