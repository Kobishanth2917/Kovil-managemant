import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowLeft, Globe, LogOut, Menu, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import { GopuramEmblem } from '../components/TempleEmblem';
import StatusBadge from '../components/StatusBadge';

export default function DashboardLayout({ title, roleLabel, navItems = [], children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();
  const { currentUser, logout } = useTempleStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <Link to="/" className="flex items-center gap-2.5">
            <GopuramEmblem className="w-9 h-9" />
            <div>
              <span className="block font-display text-xl font-semibold text-[#4A3B32]">
                Koovil
              </span>
              <span className="block text-[11px] font-medium text-[#806F63]">{roleLabel}</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#806F63] hover:bg-[#FFF5E6]"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="space-y-1" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8A64A] text-[#FFFDF7] shadow-sm'
                      : 'text-[#4A3B32] hover:bg-[#FFF5E6]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      {Icon && <Icon className="w-4 h-4 shrink-0" />}
                      {item.label}
                    </span>
                    {item.badge > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          isActive
                            ? 'bg-[#FFFDF7]/25 text-[#FFFDF7]'
                            : 'bg-[#FFF5E6] text-[#B8731B]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-[#EDE0C8] space-y-2">
        <Link
          to="/"
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#806F63] hover:bg-[#FFF5E6] hover:text-[#4A3B32] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('Public Temple Site', 'பொது இணையதளம்')}
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#8B4A3E] hover:bg-[#F7EBE8] transition-colors"
        >
          <LogOut className="w-4 h-4" />
          {t('Sign Out', 'வெளியேறு')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#4A3B32] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#EDE0C8] bg-[#FFFDF7] sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#4A3B32]/40 backdrop-blur-sm flex"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] bg-[#FFFDF7] h-full border-r border-[#EDE0C8] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#EDE0C8] px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EDE0C8] bg-[#FFF5E6]/60 text-[#4A3B32]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-xl sm:text-2xl font-semibold text-[#4A3B32] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8B86A]/55 bg-[#FFF5E6]/75 px-2.5 py-1.5 text-xs font-medium text-[#4A3B32] hover:bg-[#FFF5E6]"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-[#D18E32]" />
              <span>{lang === 'en' ? 'EN / தமிழ்' : 'தமிழ் / EN'}</span>
            </button>
            <StatusBadge tone="saffron">{roleLabel}</StatusBadge>
            {currentUser && (
              <span className="hidden md:inline text-sm font-medium text-[#806F63]">
                {currentUser.name}
              </span>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
