import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, LayoutDashboard, LogIn, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/templeData';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import { GopuramEmblem } from './TempleEmblem';
import Button from './Button';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();
  const { currentUser, templeInfo } = useTempleStore();

  const closeMobile = () => setMobileOpen(false);

  const dashboardPath =
    currentUser?.role === 'ADMIN'
      ? '/admin/dashboard'
      : currentUser?.role === 'PRIEST'
        ? '/priest/dashboard'
        : '/devotee/dashboard';

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#EDE0C8] shadow-[0_2px_12px_-4px_rgba(74,59,50,0.05)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[74px] items-center justify-between gap-4">
          {/* Mobile Hamburger + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center h-10 w-10 rounded-xl border border-[#EDE0C8] bg-[#FFF5E6]/60 text-[#4A3B32] hover:bg-[#FFF5E6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A64A]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              to="/"
              onClick={closeMobile}
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <GopuramEmblem className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105" />
              <div className="leading-tight">
                <span className="block font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#4A3B32]">
                  {t(templeInfo.brandName.en, templeInfo.brandName.ta)}
                </span>
                <span className="block font-tamil text-[11px] font-medium text-[#806F63]">
                  {lang === 'en' ? 'அருள்மிகு திருக்கோவில்' : 'Koovil Temple'}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFF5E6] text-[#B8731B] border border-[#D8B86A]/45'
                      : 'text-[#4A3B32]/85 hover:text-[#4A3B32] hover:bg-[#FFF5E6]/60'
                  }`
                }
              >
                {t(link.labelEn, link.labelTa)}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Language Toggle & Login/Dashboard */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8B86A]/55 bg-[#FFF5E6]/75 px-3 py-2 text-xs sm:text-sm font-medium text-[#4A3B32] hover:bg-[#FFF5E6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A64A]"
              aria-label="Toggle language between English and Tamil"
            >
              <Globe className="w-4 h-4 text-[#D18E32]" />
              <span className={lang === 'en' ? 'font-semibold text-[#4A3B32]' : 'text-[#806F63]'}>
                EN
              </span>
              <span className="text-[#D8B86A]">/</span>
              <span
                className={`font-tamil ${
                  lang === 'ta' ? 'font-semibold text-[#4A3B32]' : 'text-[#806F63]'
                }`}
              >
                தமிழ்
              </span>
            </button>

            {currentUser ? (
              <Button to={dashboardPath} variant="secondary" size="sm" className="hidden sm:inline-flex">
                <LayoutDashboard className="w-4 h-4 text-[#D18E32]" />
                {t('Portal', 'பலகை')}
              </Button>
            ) : (
              <Button to="/login" variant="primary" size="sm" className="hidden sm:inline-flex">
                <LogIn className="w-4 h-4" />
                {t('Login', 'உள்நுழைக')}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EDE0C8] bg-[#FFFDF7] px-4 py-4 space-y-1.5 animate-fade-in">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFF5E6] text-[#B8731B] border border-[#D8B86A]/40'
                      : 'text-[#4A3B32] hover:bg-[#FFF5E6]/60'
                  }`
                }
              >
                {t(link.labelEn, link.labelTa)}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 mt-2 border-t border-[#EDE0C8] flex items-center gap-3">
            {currentUser ? (
              <Button
                to={dashboardPath}
                variant="secondary"
                size="md"
                className="w-full"
                onClick={closeMobile}
              >
                <LayoutDashboard className="w-4 h-4 text-[#D18E32]" />
                {t('Open Dashboard', 'பலகையைத் திறக்க')}
              </Button>
            ) : (
              <Button to="/login" variant="primary" size="md" className="w-full" onClick={closeMobile}>
                <LogIn className="w-4 h-4" />
                {t('Login / Register', 'உள்நுழைவு / பதிவு')}
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
