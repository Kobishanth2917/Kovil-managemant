import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import { GopuramEmblem } from '../components/TempleEmblem';
import Card from '../components/Card';
import Button from '../components/Button';

export default function Register() {
  const { t } = useLanguage();
  const { registerDevotee } = useTempleStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    nakshatram: '',
    gotram: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = registerDevotee(form);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/devotee/dashboard');
  };

  return (
    <section className="py-14 sm:py-20 bg-[#FFFDF7] min-h-[75vh] flex items-center temple-kolam-pattern">
      <div className="mx-auto max-w-lg w-full px-4 sm:px-6">
        <Card surface="white" hover={false} padding="p-6 sm:p-9">
          <div className="text-center mb-6">
            <GopuramEmblem className="w-12 h-12 mx-auto mb-3" />
            <h1 className="font-display text-3xl font-semibold text-[#4A3B32]">
              {t('Devotee Registration', 'பக்தர் பதிவு')}
            </h1>
            <p className="mt-1 text-sm text-[#806F63]">
              {t(
                'Create your local demo devotee account to book poojas and manage receipts.',
                'பூஜை முன்பதிவுகள் மற்றும் நன்கொடை இரசீதுகளை நிர்வகிக்கப் பதிவு செய்யுங்கள்.'
              )}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-[#D9B6AF] bg-[#F7EBE8] px-4 py-2.5 text-sm text-[#8B4A3E]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Full Name', 'முழுப் பெயர்')} *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Karthikeyan Ramanathan"
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                  {t('Phone', 'தொலைபேசி')} *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+94 77 234 5678"
                  className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                  {t('Birth Star (Nakshatram)', 'நட்சத்திரம்')}
                </label>
                <input
                  type="text"
                  value={form.nakshatram}
                  onChange={(e) => setForm({ ...form, nakshatram: e.target.value })}
                  placeholder="Rohini"
                  className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Email', 'மின்னஞ்சல்')} *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="karthik@example.com"
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Password', 'கடவுச்சொல்')} *
              </label>
              <input
                type="password"
                required
                minLength={4}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <UserPlus className="w-4 h-4" />
              {t('Create Account', 'கணக்குத் தொடங்கு')}
            </Button>

            <p className="text-center text-xs text-[#806F63] pt-2">
              {t('Already registered?', 'ஏற்கனவே கணக்கு உள்ளதா?')}{' '}
              <Link to="/login" className="font-semibold text-[#B8731B] hover:underline">
                {t('Sign In', 'உள்நுழைய')}
              </Link>
            </p>
          </form>
        </Card>
      </div>
    </section>
  );
}
