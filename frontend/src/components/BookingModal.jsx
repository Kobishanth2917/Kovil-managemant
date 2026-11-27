import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import Modal from './Modal';
import Button from './Button';
import BookingStatusStepper from './BookingStatusStepper';

export default function BookingModal({ isOpen, onClose, initialPooja = null }) {
  const { t } = useLanguage();
  const { poojas, currentUser, addBooking } = useTempleStore();

  const availablePoojas = poojas.filter((p) => p.available !== false);

  const [step, setStep] = useState(1); // 1: Form (Pooja/Date/Time/Details), 2: Review, 3: Confirmation
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    poojaId: '',
    date: new Date().toISOString().slice(0, 10),
    time: '07:30 AM',
    people: 1,
    specialRequest: '',
  });
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const chosen = initialPooja || availablePoojas[0];
    setStep(1);
    setSubmittedBooking(null);
    setError('');
    setForm({
      name: currentUser?.role === 'DEVOTEE' ? currentUser.name : '',
      phone: currentUser?.role === 'DEVOTEE' ? currentUser.phone : '',
      email: currentUser?.role === 'DEVOTEE' ? currentUser.email : '',
      poojaId: chosen?.id || '',
      date: new Date().toISOString().slice(0, 10),
      time: chosen?.availableTimes?.[0] || '07:30 AM',
      people: 1,
      specialRequest: '',
    });
  }, [isOpen, initialPooja]);

  const selectedPooja =
    availablePoojas.find((p) => p.id === form.poojaId) || availablePoojas[0];

  const totalAmount = selectedPooja
    ? selectedPooja.id === 'archana'
      ? selectedPooja.price * Math.max(1, Number(form.people) || 1)
      : selectedPooja.price
    : 0;

  const handlePoojaChange = (poojaId) => {
    const found = availablePoojas.find((p) => p.id === poojaId);
    setForm((prev) => ({
      ...prev,
      poojaId,
      time: found?.availableTimes?.[0] || prev.time,
    }));
  };

  const handleProceedToReview = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError(
        t(
          'Please enter your name, phone number, and email address.',
          'தயவுசெய்து உங்கள் பெயர், தொலைபேசி எண் மற்றும் மின்னஞ்சலை உள்ளிடவும்.'
        )
      );
      return;
    }
    setError('');
    setStep(2);
  };

  const handleConfirmBooking = () => {
    const created = addBooking({
      ...form,
      poojaName: selectedPooja?.nameEn || 'Pooja',
      totalAmount,
    });
    setSubmittedBooking(created);
    setStep(3);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        step === 3
          ? t('Booking Confirmed', 'பூஜை முன்பதிவு உறுதி செய்யப்பட்டது')
          : step === 2
            ? t('Review Booking', 'முன்பதிவு சரிபார்ப்பு')
            : t('Book Pooja & Seva', 'பூஜை & சேவை முன்பதிவு')
      }
      maxWidth="max-w-xl"
    >
      {/* Step Bar */}
      <div className="mb-5 flex items-center justify-center gap-2 text-xs font-medium">
        {[
          { num: 1, label: t('Details', 'விவரம்') },
          { num: 2, label: t('Review', 'சரிபார்ப்பு') },
          { num: 3, label: t('Confirmed', 'உறுதி') },
        ].map((item, idx) => (
          <div key={item.num} className="flex items-center gap-2">
            <span
              className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${
                step >= item.num
                  ? 'bg-[#E8A64A] text-[#FFFDF7]'
                  : 'bg-[#FFF5E6] text-[#806F63] border border-[#EDE0C8]'
              }`}
            >
              {item.num}
            </span>
            <span className={step >= item.num ? 'text-[#4A3B32]' : 'text-[#806F63]'}>
              {item.label}
            </span>
            {idx < 2 && <span className="h-px w-6 bg-[#D8B86A]/60" />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <form onSubmit={handleProceedToReview} className="space-y-4">
          {error && (
            <div className="rounded-xl border border-[#D9B6AF] bg-[#F7EBE8] px-4 py-2.5 text-sm text-[#8B4A3E]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
              {t('1. Select Pooja', '1. பூஜையைத் தேர்ந்தெடுக்கவும்')}
            </label>
            <select
              value={form.poojaId}
              onChange={(e) => handlePoojaChange(e.target.value)}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
            >
              {availablePoojas.map((p) => (
                <option key={p.id} value={p.id}>
                  {t(p.nameEn, p.nameTa)} — LKR {Number(p.price).toLocaleString('en-US')}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D18E32]" />
                {t('2. Date', '2. தேதி')}
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D18E32]" />
                {t('3. Time', '3. நேரம்')}
              </label>
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
              >
                {(selectedPooja?.availableTimes || ['07:30 AM', '09:00 AM', '06:00 PM']).map(
                  (slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                <Users className="w-3.5 h-3.5 text-[#D18E32]" />
                {t('People', 'நபர்கள்')}
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={form.people}
                onChange={(e) => setForm({ ...form, people: e.target.value })}
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Devotee Name', 'பக்தர் பெயர்')} *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Meenakshi Sundaram"
                className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                {t('Phone Number', 'தொலைபேசி எண்')} *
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
              placeholder="devotee@koovil.com"
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
              {t('Special Request / Nakshatram', 'சிறப்பு வேண்டுகோள் / நட்சத்திரம்')}
            </label>
            <textarea
              rows={2}
              value={form.specialRequest}
              onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
              placeholder={t(
                'Optional: family names, birth star (Nakshatram), or Gotram',
                'விருப்பம்: குடும்பப் பெயர், நட்சத்திரம் அல்லது கோத்திரம்'
              )}
              className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
            />
          </div>

          <div className="rounded-xl bg-[#FFF5E6] border border-[#D8B86A]/55 px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-[#4A3B32]">{t('Estimated Total', 'மொத்தத் தொகை')}</span>
            <span className="font-display text-2xl font-semibold text-[#B8731B]">
              LKR {totalAmount.toLocaleString('en-US')}
            </span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <Button variant="ghost" onClick={onClose}>
              {t('Cancel', 'ரத்து')}
            </Button>
            <Button type="submit" variant="primary" size="md">
              {t('Review Booking', 'முன்பதிவைச் சரிபார்க்க')}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </form>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#D8B86A]/55 bg-[#FFF5E6]/75 p-5 space-y-2.5 text-sm">
            <div className="flex justify-between border-b border-[#EDE0C8] pb-2">
              <span className="text-[#806F63]">{t('Pooja Selected', 'பூஜை')}</span>
              <span className="font-semibold text-[#4A3B32]">
                {t(selectedPooja?.nameEn, selectedPooja?.nameTa)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#806F63]">{t('Date & Time', 'தேதி & நேரம்')}</span>
              <span className="font-medium text-[#4A3B32]">
                {form.date} • {form.time}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#806F63]">{t('Devotee Name', 'பக்தர் பெயர்')}</span>
              <span className="font-medium text-[#4A3B32]">{form.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#806F63]">{t('Phone & Email', 'தொடர்பு')}</span>
              <span className="font-medium text-[#4A3B32]">
                {form.phone} • {form.email}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#806F63]">{t('Number of Persons', 'பக்தர்கள்')}</span>
              <span className="font-medium text-[#4A3B32]">{form.people}</span>
            </div>
            {form.specialRequest && (
              <div className="pt-1 border-t border-[#EDE0C8] text-xs text-[#806F63]">
                <strong>{t('Note:', 'குறிப்பு:')}</strong> {form.specialRequest}
              </div>
            )}
            <div className="flex justify-between border-t border-[#EDE0C8] pt-2 text-base font-semibold">
              <span>{t('Total Amount', 'மொத்தத் தொகை')}</span>
              <span className="text-[#B8731B]">LKR {totalAmount.toLocaleString('en-US')}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Button variant="outline" onClick={() => setStep(1)}>
              <ArrowLeft className="w-4 h-4" />
              {t('Edit Details', 'மாற்றுக')}
            </Button>
            <Button variant="primary" onClick={handleConfirmBooking}>
              {t('Confirm Booking', 'முன்பதிவை உறுதி செய்')}
            </Button>
          </div>
        </div>
      )}

      {step === 3 && submittedBooking && (
        <div className="space-y-5 text-center py-2">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF2E4] text-[#53623A] border border-[#A8B58A]">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div>
            <h4 className="font-display text-2xl font-semibold text-[#4A3B32]">
              {t('Booking submitted successfully.', 'முன்பதிவு வெற்றிகரமாகச் சமர்ப்பிக்கப்பட்டது.')}
            </h4>
            <p className="mt-1 text-sm text-[#806F63]">
              {t(
                'Reference ID:',
                'முன்பதிவு எண்:'
              )}{' '}
              <strong className="text-[#4A3B32]">{submittedBooking.id}</strong>
            </p>
          </div>

          <BookingStatusStepper status={submittedBooking.status} />

          <div className="rounded-2xl border border-[#D8B86A]/55 bg-[#FFF5E6]/75 p-4 text-left space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#806F63]">{t('Pooja', 'பூஜை')}</span>
              <span className="font-medium text-[#4A3B32]">{submittedBooking.poojaName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#806F63]">{t('Date & Time', 'தேதி & நேரம்')}</span>
              <span className="font-medium text-[#4A3B32]">
                {submittedBooking.date} • {submittedBooking.time}
              </span>
            </div>
            <div className="flex justify-between font-semibold border-t border-[#EDE0C8] pt-2">
              <span>{t('Total Offering', 'மொத்தத் தொகை')}</span>
              <span className="text-[#B8731B]">
                LKR {submittedBooking.totalAmount.toLocaleString('en-US')}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="secondary" onClick={onClose}>
              {t('Done', 'முடிந்தது')}
            </Button>
            <Button
              to={
                currentUser?.role === 'DEVOTEE'
                  ? `/devotee/bookings/${submittedBooking.id}`
                  : '/login'
              }
              variant="primary"
              onClick={onClose}
            >
              {currentUser?.role === 'DEVOTEE'
                ? t('Track Booking Status', 'நிலையைக் கண்காணிக்க')
                : t('Sign In as Devotee to Track', 'பக்தர் பலகையில் பார்க்க')}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
