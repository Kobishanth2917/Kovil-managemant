import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, Share2, Youtube, Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import { GopuramEmblem } from './TempleEmblem';

const FOOTER_LINKS = [
  { to: '/pooja', labelEn: 'Pooja', labelTa: 'பூஜைகள்' },
  { to: '/festivals', labelEn: 'Festivals', labelTa: 'திருவிழாக்கள்' },
  { to: '/gallery', labelEn: 'Gallery', labelTa: 'புகைப்படங்கள்' },
  { to: '/donations', labelEn: 'Donations', labelTa: 'நன்கொடை' },
  { to: '/contact', labelEn: 'Contact', labelTa: 'தொடர்புக்கு' },
];

export default function Footer() {
  const { t } = useLanguage();
  const { templeInfo } = useTempleStore();

  return (
    <footer className="bg-[#FFF5E6] border-t border-[#D8B86A]/45 text-[#4A3B32]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Temple Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <GopuramEmblem className="w-11 h-11" />
              <div>
                <span className="block font-display text-2xl font-semibold text-[#4A3B32]">
                  {t(templeInfo.brandName.en, templeInfo.brandName.ta)}
                </span>
                <span className="block font-tamil text-xs text-[#806F63]">
                  {t(templeInfo.fullTitle.en, templeInfo.fullTitle.ta)}
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#806F63] leading-relaxed max-w-sm">
              {t(
                'A peaceful Tamil Hindu sanctuary dedicated to Agamic worship, Vedic learning, Annadhanam, and cultural harmony.',
                'ஆகம வழிபாடு, திருமுறை இசை, அன்னதானம் மற்றும் ஆன்மீகப் பண்பாட்டைப் போற்றும் புனிதத் திருக்கோவில்.'
              )}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: Youtube, label: 'YouTube', to: '/gallery' },
                { icon: Instagram, label: 'Instagram', to: '/gallery' },
                { icon: Facebook, label: 'Facebook', to: '/contact' },
                { icon: Share2, label: 'Share', to: '/contact' },
              ].map(({ icon: Icon, label, to }) => (
                <Link
                  key={label}
                  to={to}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF7] border border-[#D8B86A]/50 text-[#4A3B32] hover:bg-[#E8A64A] hover:text-[#FFFDF7] hover:border-[#E8A64A] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#4A3B32] mb-4">
              {t('Quick Links', 'விரைவு இணைப்புகள்')}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#806F63] hover:text-[#B8731B] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#D8B86A]" />
                    {t(link.labelEn, link.labelTa)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-[#4A3B32] mb-4">
              {t('Temple Contact & Darshan Hours', 'தொடர்பு மற்றும் தரிசன நேரம்')}
            </h3>
            <ul className="space-y-3 text-sm text-[#806F63]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D18E32] shrink-0 mt-0.5" />
                <span>{t(templeInfo.address.en, templeInfo.address.ta)}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D18E32] shrink-0 mt-0.5" />
                <div>
                  <span className="block">
                    {t(templeInfo.timings.morning.labelEn, templeInfo.timings.morning.labelTa)}:{' '}
                    <strong className="font-medium text-[#4A3B32]">
                      {templeInfo.timings.morning.time}
                    </strong>
                  </span>
                  <span className="block">
                    {t(templeInfo.timings.evening.labelEn, templeInfo.timings.evening.labelTa)}:{' '}
                    <strong className="font-medium text-[#4A3B32]">
                      {templeInfo.timings.evening.time}
                    </strong>
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D18E32] shrink-0" />
                <a
                  href={`tel:${templeInfo.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#4A3B32] transition-colors"
                >
                  {templeInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D18E32] shrink-0" />
                <a
                  href={`mailto:${templeInfo.email}`}
                  className="hover:text-[#4A3B32] transition-colors"
                >
                  {templeInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-[#D8B86A]/35 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#806F63]">
          <p>
            © {new Date().getFullYear()}{' '}
            {t(
              'Koovil — Arulmigu Temple Trust. All rights reserved.',
              'கோவில் — அருள்மிகு திருக்கோவில் அறக்கட்டளை. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
            )}
          </p>
          <p className="font-tamil text-[#806F63]">திருச்சிற்றம்பலம் • ஓம் நமசிவாய</p>
        </div>
      </div>
    </footer>
  );
}
