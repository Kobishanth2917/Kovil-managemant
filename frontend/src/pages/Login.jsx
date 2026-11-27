import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Flame, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { DEMO_ACCOUNTS, useTempleStore } from '../hooks/useTempleStore';
import { GopuramEmblem } from '../components/TempleEmblem';
import Card from '../components/Card';
import Button from '../components/Button';

const ROLE_META = {
  DEVOTEE: {
    titleEn: 'Devotee',
    titleTa: 'பக்தர்',
    icon: UserCheck,
    path: '/devotee/dashboard',
  },
  PRIEST: {
    titleEn: 'Priest',
    titleTa: 'அர்ச்சகர்',
    icon: Flame,
    path: '/priest/dashboard',
  },
  ADMIN: {
    titleEn: 'Admin',
    titleTa: 'நிர்வாகி',
    icon: ShieldCheck,
    path: '/admin/dashboard',
  },
};

export default function Login() {
  const { t } = useLanguage();
  const { loginWithCredentials, loginMockUser } = useTempleStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('devotee@koovil.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const routeByRole = (role) => {
    navigate(ROLE_META[role]?.path || '/devotee/dashboard');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = loginWithCredentials(email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError('');
    routeByRole(res.user.role);
  };

  const handleQuickDemoLogin = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    const user = loginMockUser({ email: acc.email, role: acc.role });
    routeByRole(user.role);
  };

  return (
    <section className="py-12 sm:py-20 bg-[#FFFDF7] min-h-[78vh] flex items-center temple-kolam-pattern">
      <div className="mx-auto max-w-4xl w-full px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Sign-in Form */}
        <Card surface="white" hover={false} padding="p-6 sm:p-8" className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="text-center mb-6">
              <GopuramEmblem className="w-11 h-11 mx-auto mb-2.5" />
              <h1 className="font-display text-3xl font-semibold text-[#4A3B32]">
                {t('Sign In to Koovil', 'கோவில் உள்நுழைவு')}
              </h1>
              <p className="mt-1 text-sm text-[#806F63]">
                {t(
                  'Role-based frontend demo login for Devotee, Priest & Admin portals.',
                  'பக்தர், அர்ச்சகர் மற்றும் நிர்வாகப் பலகைகளுக்கான மாதிரி உள்நுழைவு.'
                )}
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-[#D9B6AF] bg-[#F7EBE8] px-4 py-2.5 text-xs sm:text-sm text-[#8B4A3E]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                  {t('Email Address', 'மின்னஞ்சல்')}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-4 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                  {t('Password', 'கடவுச்சொல்')}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#806F63] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] pl-10 pr-4 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                  />
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                {t('Sign In', 'உள்நுழைக')}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>

          <p className="text-center text-xs text-[#806F63] pt-5 mt-5 border-t border-[#EDE0C8]">
            {t('New devotee?', 'புதிய பக்தரா?')}{' '}
            <Link to="/register" className="font-semibold text-[#B8731B] hover:underline">
              {t('Register here', 'இங்கே பதிவு செய்யவும்')}
            </Link>
          </p>
        </Card>

        {/* Demo Accounts Quick Switch */}
        <Card surface="cream" hover={false} padding="p-6 sm:p-8" className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#B8731B] mb-1.5">
              {t('Instant Demo Access', 'விரைவு மாதிரி அணுகல்')}
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#4A3B32]">
              {t('Demo Login Accounts', 'மாதிரி உள்நுழைவு கணக்குகள்')}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#806F63] mb-5">
              {t(
                'Click any role card below to auto-sign in and test that dashboard immediately.',
                'கீழே உள்ள எந்தப் பணியையும் கிளிக் செய்து நேரடியாக அந்தப் பலகையைப் பரிசோதிக்கலாம்.'
              )}
            </p>

            <div className="space-y-3">
              {DEMO_ACCOUNTS.map((acc) => {
                const meta = ROLE_META[acc.role];
                const Icon = meta.icon;
                return (
                  <button
                    key={acc.role}
                    type="button"
                    onClick={() => handleQuickDemoLogin(acc)}
                    className="w-full text-left rounded-2xl border border-[#EDE0C8] bg-[#FFFDF7] hover:border-[#E8A64A] hover:shadow-soft p-4 transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF5E6] border border-[#D8B86A]/55 text-[#D18E32] group-hover:bg-[#E8A64A] group-hover:text-[#FFFDF7] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display text-lg font-semibold text-[#4A3B32]">
                          {t(meta.titleEn, meta.titleTa)}
                        </p>
                        <p className="text-xs text-[#806F63]">
                          {acc.email} • <span className="font-mono">123456</span>
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#D18E32] shrink-0 transition-transform group-hover:translate-x-1" />
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-5 text-[11px] text-[#806F63]">
            {t(
              'Note: Frontend demo authentication only. Session & actions persist locally in your browser.',
              'குறிப்பு: இது முற்றிலும் முன்பக்க மாதிரி (Frontend Demo) மட்டுமே.'
            )}
          </p>
        </Card>
      </div>
    </section>
  );
}
