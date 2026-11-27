import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Button from '../components/Button';

export default function Contact() {
  const { t } = useLanguage();
  const { templeInfo } = useTempleStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      <section className="bg-[#FFF5E6]/70 border-b border-[#EDE0C8] py-14 sm:py-16 temple-kolam-pattern">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            eyebrow={t('Temple Office', 'தொடர்பு மையம்')}
            title={t('Contact Us', 'தொடர்பு கொள்ள')}
            tamilSubtitle="அருள்மிகு திருக்கோவில் அலுவலகம்"
            description={t(
              'Reach out to our temple office for special pooja arrangements, group pilgrimages, wedding sankalpams, or volunteer seva.',
              'சிறப்பு பூஜைகள், குழு தரிசனம், சுப நிகழ்ச்சிகள் மற்றும் தொண்டு சேவைகளுக்குத் திருக்கோவில் அலுவலகத்தைத் தொடர்பு கொள்ளவும்.'
            )}
          />
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Temple Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            <Card surface="cream" hover={false} className="space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#D18E32] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {t('Address', 'முகவரி')}
                  </h3>
                  <p className="text-sm text-[#806F63]">
                    {t(templeInfo.address.en, templeInfo.address.ta)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#D18E32] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {t('Phone', 'தொலைபேசி')}
                  </h3>
                  <p className="text-sm text-[#806F63]">{templeInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#D18E32] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {t('Email', 'மின்னஞ்சல்')}
                  </h3>
                  <p className="text-sm text-[#806F63]">{templeInfo.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#D18E32] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {t('Opening Hours', 'தரிசன நேரம்')}
                  </h3>
                  <p className="text-sm text-[#806F63]">
                    {t(templeInfo.timings.morning.labelEn, templeInfo.timings.morning.labelTa)}:{' '}
                    {templeInfo.timings.morning.time}
                  </p>
                  <p className="text-sm text-[#806F63]">
                    {t(templeInfo.timings.evening.labelEn, templeInfo.timings.evening.labelTa)}:{' '}
                    {templeInfo.timings.evening.time}
                  </p>
                </div>
              </div>
            </Card>

            {/* Map Placeholder */}
            <div className="rounded-2xl border border-[#EDE0C8] bg-[#F9F2E2] p-8 text-center shadow-soft">
              <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E8A64A] text-[#FFFDF7]">
                <MapPin className="w-5 h-5" />
              </div>
              <p className="font-display text-xl font-semibold text-[#4A3B32]">
                {t('Interactive Temple Map', 'திருக்கோவில் வரைபடம்')}
              </p>
              <p className="mt-1 text-xs text-[#806F63]">
                {t(templeInfo.address.en, templeInfo.address.ta)}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Card surface="white" hover={false} padding="p-6 sm:p-8">
              {sent ? (
                <div className="text-center py-10 space-y-4">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF2E4] text-[#53623A] border border-[#A8B58A]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#4A3B32]">
                    {t('Message Sent Successfully', 'உங்கள் செய்தி அனுப்பப்பட்டது')}
                  </h3>
                  <p className="text-sm text-[#806F63] max-w-md mx-auto">
                    {t(
                      'Thank you for reaching out. Our temple office coordinator will respond shortly.',
                      'தொடர்பு கொண்டமைக்கு நன்றி. ஆலய அலுவலகப் பொறுப்பாளர் விரைவில் பதிலளிப்பார்.'
                    )}
                  </p>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
                    }}
                  >
                    {t('Send Another Inquiry', 'மற்றொரு செய்தி அனுப்ப')}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-2xl font-semibold text-[#4A3B32] mb-2">
                    {t('Send an Inquiry', 'அலுவலகத்திற்கு செய்தி அனுப்பவும்')}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                        {t('Your Name', 'உங்கள் பெயர்')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                        {t('Phone', 'தொலைபேசி')} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                        {t('Email', 'மின்னஞ்சல்')} *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                        {t('Subject', 'பொருள்')}
                      </label>
                      <input
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder={t('Pooja inquiry / Group visit', 'பூஜை விபரம் / குழு தரிசனம்')}
                        className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                      {t('Message', 'செய்தி')} *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg">
                    <Send className="w-4 h-4" />
                    {t('Send Message', 'செய்தியை அனுப்பு')}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
