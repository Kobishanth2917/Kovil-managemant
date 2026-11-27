import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, HeartHandshake, ShieldAlert } from 'lucide-react';
import { DONATION_AMOUNTS, DONATION_PURPOSES } from '../data/templeData';
import { useLanguage } from '../hooks/useLanguage';
import { useTempleStore } from '../hooks/useTempleStore';
import SectionTitle from '../components/SectionTitle';
import DonationCard from '../components/DonationCard';
import Card from '../components/Card';
import Button from '../components/Button';

export default function Donations() {
  const { t } = useLanguage();
  const { currentUser, addDonation } = useTempleStore();

  const [step, setStep] = useState(1); // 1: Form, 2: Review, 3: Mock Payment Screen, 4: Success
  const [purpose, setPurpose] = useState(DONATION_PURPOSES[0].id);
  const [selectedPreset, setSelectedPreset] = useState(1000);
  const [customAmount, setCustomAmount] = useState('');
  const [donor, setDonor] = useState({
    name: currentUser?.role === 'DEVOTEE' ? currentUser.name : '',
    phone: currentUser?.role === 'DEVOTEE' ? currentUser.phone : '',
    email: currentUser?.role === 'DEVOTEE' ? currentUser.email : '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Mock Card (Demo)');
  const [confirmedDonation, setConfirmedDonation] = useState(null);
  const [error, setError] = useState('');

  const effectiveAmount = customAmount ? Number(customAmount) : selectedPreset;

  const handleToReview = (e) => {
    e.preventDefault();
    if (!donor.name.trim() || !donor.phone.trim() || !donor.email.trim()) {
      setError(
        t(
          'Please fill in your name, phone number, and email.',
          'தயவுசெய்து உங்கள் பெயர், தொலைபேசி எண் மற்றும் மின்னஞ்சலை உள்ளிடவும்.'
        )
      );
      return;
    }
    if (!effectiveAmount || effectiveAmount < 100) {
      setError(t('Minimum donation amount is LKR 100.', 'குறைந்தபட்ச நன்கொடை LKR 100 ஆகும்.'));
      return;
    }
    setError('');
    setStep(2);
  };

  const handleCompleteMockPayment = () => {
    const created = addDonation({
      ...donor,
      purpose,
      amount: effectiveAmount,
      paymentMethod,
    });
    setConfirmedDonation(created);
    setStep(4);
  };

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      <section className="bg-[#FFF5E6]/70 border-b border-[#EDE0C8] py-14 sm:py-16 temple-kolam-pattern">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            eyebrow={t('Sacred Giving', 'அறக்கொடை & திருப்பணி')}
            title={t('Support Our Temple', 'திருக்கோவில் நன்கொடை')}
            tamilSubtitle="அன்னதானம் • திருவிழா • பூஜை • ஆலயத் திருப்பணி"
            description={t(
              'Your contribution helps us preserve our spiritual traditions, maintain the temple and support community activities.',
              'உங்கள் பங்களிப்பு எமது ஆன்மீக மரபுகளைப் பாதுகாக்கவும், திருக்கோவிலைப் பராமரிக்கவும், அன்னதானப் பணியைத் தொடரவும் உதவுகிறது.'
            )}
          />

          {/* Flow Progress Indicator */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-medium">
            {[
              { n: 1, label: t('1. Purpose & Details', '1. நோக்கம் & விவரம்') },
              { n: 2, label: t('2. Review', '2. சரிபார்ப்பு') },
              { n: 3, label: t('3. Mock Payment', '3. மாதிரிப் பணம்') },
              { n: 4, label: t('4. Confirmed', '4. உறுதி') },
            ].map((s, idx) => (
              <div key={s.n} className="flex items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 border ${
                    step >= s.n
                      ? 'bg-[#E8A64A] text-[#FFFDF7] border-[#E8A64A]'
                      : 'bg-[#FFFDF7] text-[#806F63] border-[#EDE0C8]'
                  }`}
                >
                  {s.label}
                </span>
                {idx < 3 && <span className="hidden sm:inline h-px w-4 bg-[#D8B86A]" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {step === 1 && (
            <div className="space-y-10">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#4A3B32] mb-5">
                  {t('Select Donation Purpose', 'நன்கொடை நோக்கத்தைத் தேர்ந்தெடுக்கவும்')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {DONATION_PURPOSES.map((item) => (
                    <DonationCard
                      key={item.id}
                      purpose={item}
                      isSelected={purpose === item.id}
                      onSelect={setPurpose}
                    />
                  ))}
                </div>
              </div>

              <form onSubmit={handleToReview} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <Card surface="white" hover={false} className="lg:col-span-6 space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-[#4A3B32]">
                    {t('Choose Offering Amount (LKR)', 'நன்கொடைத் தொகை (LKR)')}
                  </h2>

                  <div className="grid grid-cols-2 gap-3">
                    {DONATION_AMOUNTS.map((amt) => {
                      const active = !customAmount && selectedPreset === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => {
                            setSelectedPreset(amt);
                            setCustomAmount('');
                          }}
                          className={`rounded-xl border px-4 py-3.5 text-base font-semibold transition-all ${
                            active
                              ? 'bg-[#E8A64A] text-[#FFFDF7] border-[#E8A64A] shadow-sm'
                              : 'bg-[#FFF5E6]/65 text-[#4A3B32] border-[#EDE0C8] hover:border-[#D8B86A]'
                          }`}
                        >
                          LKR {amt.toLocaleString('en-US')}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                      {t('Custom Amount (LKR)', 'விருப்பத் தொகை (LKR)')}
                    </label>
                    <input
                      type="number"
                      min="100"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder={t('Enter custom amount in LKR', 'தொகையை உள்ளிடவும்')}
                      className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-4 py-3 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                    />
                  </div>
                </Card>

                <Card surface="cream" hover={false} className="lg:col-span-6 space-y-4">
                  <h2 className="font-display text-2xl font-semibold text-[#4A3B32]">
                    {t('Donor Details', 'நன்கொடையாளர் விவரம்')}
                  </h2>

                  {error && (
                    <div className="rounded-xl border border-[#D9B6AF] bg-[#F7EBE8] px-4 py-2.5 text-sm text-[#8B4A3E]">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                      {t('Full Name', 'முழுப் பெயர்')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={donor.name}
                      onChange={(e) => setDonor({ ...donor, name: e.target.value })}
                      placeholder="Meenakshi Sundaram"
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
                        value={donor.phone}
                        onChange={(e) => setDonor({ ...donor, phone: e.target.value })}
                        placeholder="+94 77 234 5678"
                        className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63] mb-1.5">
                        {t('Email', 'மின்னஞ்சல்')} *
                      </label>
                      <input
                        type="email"
                        required
                        value={donor.email}
                        onChange={(e) => setDonor({ ...donor, email: e.target.value })}
                        placeholder="devotee@koovil.com"
                        className="w-full rounded-xl border border-[#EDE0C8] bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#4A3B32] focus:border-[#E8A64A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#FFFDF7] border border-[#D8B86A]/45 px-4 py-3 flex items-center justify-between">
                    <span className="text-sm text-[#806F63]">{purpose}</span>
                    <span className="font-display text-2xl font-semibold text-[#B8731B]">
                      LKR {(effectiveAmount || 0).toLocaleString('en-US')}
                    </span>
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    {t('Review Donation', 'நன்கொடையைச் சரிபார்க்க')}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Card>
              </form>
            </div>
          )}

          {step === 2 && (
            <Card surface="white" hover={false} padding="p-8" className="max-w-xl mx-auto space-y-6">
              <h2 className="font-display text-3xl font-semibold text-[#4A3B32] text-center">
                {t('Review Your Offering', 'நன்கொடைச் சரிபார்ப்பு')}
              </h2>

              <div className="rounded-2xl bg-[#FFF5E6]/75 border border-[#D8B86A]/55 p-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#806F63]">{t('Purpose', 'நோக்கம்')}</span>
                  <span className="font-semibold text-[#4A3B32]">{purpose}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#806F63]">{t('Donor Name', 'பெயர்')}</span>
                  <span className="font-medium text-[#4A3B32]">{donor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#806F63]">{t('Phone & Email', 'தொடர்பு')}</span>
                  <span className="font-medium text-[#4A3B32]">
                    {donor.phone} • {donor.email}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#EDE0C8] pt-3 text-lg font-semibold">
                  <span>{t('Donation Amount', 'நன்கொடைத் தொகை')}</span>
                  <span className="text-[#B8731B]">
                    LKR {effectiveAmount.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              <div className="flex justify-between gap-3">
                <Button variant="outline" onClick={() => setStep(1)}>
                  <ArrowLeft className="w-4 h-4" />
                  {t('Edit', 'மாற்றுக')}
                </Button>
                <Button variant="primary" onClick={() => setStep(3)}>
                  {t('Proceed to Mock Payment', 'மாதிரிப் பணம் செலுத்த')}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          )}

          {step === 3 && (
            <Card surface="white" hover={false} padding="p-8" className="max-w-xl mx-auto space-y-6">
              <div className="rounded-xl border border-[#E8A64A]/60 bg-[#FFF5E6] px-4 py-3 flex items-start gap-3 text-xs sm:text-sm text-[#4A3B32]">
                <ShieldAlert className="w-5 h-5 text-[#D18E32] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">
                    {t('MOCK PAYMENT SCREEN (FRONTEND DEMO ONLY)', 'மாதிரிப் பணம் செலுத்தும் திரை (டெமோ மட்டும்)')}
                  </p>
                  <p className="text-[#806F63] mt-0.5">
                    {t(
                      'No real payment gateway is connected and no money is charged.',
                      'உண்மையான பணப் பரிவர்த்தனை எதுவும் நடைபெறாது.'
                    )}
                  </p>
                </div>
              </div>

              <div className="text-center">
                <p className="text-xs uppercase tracking-wider text-[#806F63]">
                  {t('Amount Due (Demo)', 'மாதிரித் தொகை')}
                </p>
                <p className="font-display text-4xl font-semibold text-[#4A3B32] mt-1">
                  LKR {effectiveAmount.toLocaleString('en-US')}
                </p>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#806F63]">
                  {t('Select Mock Payment Method', 'மாதிரிப் பணம் செலுத்தும் முறை')}
                </label>
                {['Mock Card (Demo)', 'Mock Bank Transfer (Demo)', 'Mock LankaQR (Demo)'].map(
                  (method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                        paymentMethod === method
                          ? 'bg-[#FFF5E6] border-[#E8A64A] text-[#4A3B32]'
                          : 'bg-[#FFFDF7] border-[#EDE0C8] text-[#806F63]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <CreditCard className="w-4 h-4 text-[#D18E32]" />
                        {method}
                      </span>
                      {paymentMethod === method && (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#E8A64A]" />
                      )}
                    </button>
                  )
                )}
              </div>

              <div className="flex justify-between gap-3 pt-2">
                <Button variant="outline" onClick={() => setStep(2)}>
                  <ArrowLeft className="w-4 h-4" />
                  {t('Back', 'பின்னால்')}
                </Button>
                <Button variant="primary" size="lg" onClick={handleCompleteMockPayment}>
                  <HeartHandshake className="w-4 h-4" />
                  {t('Simulate Successful Payment', 'மாதிரி கட்டணத்தை வெற்றிகரமாக்கு')}
                </Button>
              </div>
            </Card>
          )}

          {step === 4 && confirmedDonation && (
            <Card surface="cream" hover={false} padding="p-8 sm:p-10" className="max-w-xl mx-auto text-center">
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF2E4] text-[#53623A] border border-[#A8B58A] mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#4A3B32]">
                {t('Donation Confirmed (Demo)', 'நன்கொடை வெற்றிகரமாகப் பதிவு செய்யப்பட்டது')}
              </h2>
              <p className="mt-2 text-sm text-[#806F63]">
                {t(
                  'Thank you for your generous support. Your mock receipt has been saved to local session storage.',
                  'உங்கள் நன்கொடைக்கு மிக்க நன்றி. மாதிரி இரசீது சேமிக்கப்பட்டது.'
                )}
              </p>

              <div className="mt-6 rounded-2xl bg-[#FFFDF7] border border-[#D8B86A]/55 p-5 text-left space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-[#EDE0C8] pb-2">
                  <span className="text-[#806F63]">{t('Receipt No', 'இரசீது எண்')}</span>
                  <span className="font-semibold text-[#4A3B32]">{confirmedDonation.receiptNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#806F63]">{t('Donor', 'நன்கொடையாளர்')}</span>
                  <span className="font-medium text-[#4A3B32]">{confirmedDonation.donorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#806F63]">{t('Purpose', 'நோக்கம்')}</span>
                  <span className="font-medium text-[#4A3B32]">{confirmedDonation.purpose}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#806F63]">{t('Method', 'முறை')}</span>
                  <span className="font-medium text-[#4A3B32]">{confirmedDonation.paymentMethod}</span>
                </div>
                <div className="flex justify-between border-t border-[#EDE0C8] pt-2 text-base font-semibold">
                  <span>{t('Amount', 'தொகை')}</span>
                  <span className="text-[#B8731B]">
                    LKR {confirmedDonation.amount.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setConfirmedDonation(null);
                    setStep(1);
                  }}
                >
                  {t('Make Another Donation', 'மற்றொரு நன்கொடை')}
                </Button>
                <Button
                  to={currentUser?.role === 'DEVOTEE' ? '/devotee/donations' : '/login'}
                  variant="primary"
                >
                  {t('View Donation History', 'நன்கொடை வரலாறு')}
                </Button>
              </div>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
