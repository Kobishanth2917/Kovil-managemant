import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import DevoteeShell from './DevoteeShell';
import Card from '../../components/Card';
import Button from '../../components/Button';

export default function DevoteeProfile() {
  const { t } = useLanguage();
  const { currentUser, updateDevoteeProfile } = useTempleStore();
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    gotram: currentUser?.gotram || 'Bharadwaja',
    nakshatram: currentUser?.nakshatram || 'Rohini',
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateDevoteeProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DevoteeShell title={t('My Profile', 'பக்தர் சுயவிவரம்')}>
      <Card surface="white" hover={false} className="max-w-2xl">
        <h2 className="font-display text-2xl font-semibold text-[#4A3B32] mb-5">
          {t('Personal & Sankalpam Details', 'தனிப்பட்ட மற்றும் சங்கல்ப விவரங்கள்')}
        </h2>

        {saved && (
          <div className="mb-4 rounded-xl bg-[#EEF2E4] border border-[#A8B58A] px-4 py-2.5 text-sm text-[#53623A] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {t('Profile saved successfully.', 'சுயவிவரம் சேமிக்கப்பட்டது.')}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Full Name', 'பெயர்')}
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Phone', 'தொலைபேசி')}
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
              {t('Email', 'மின்னஞ்சல்')}
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Gotram', 'கோத்திரம்')}
              </label>
              <input
                type="text"
                value={form.gotram}
                onChange={(e) => setForm({ ...form, gotram: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Nakshatram', 'நட்சத்திரம்')}
              </label>
              <input
                type="text"
                value={form.nakshatram}
                onChange={(e) => setForm({ ...form, nakshatram: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" size="md">
            {t('Save Changes', 'மாற்றங்களைச் சேமி')}
          </Button>
        </form>
      </Card>
    </DevoteeShell>
  );
}
