import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import DevoteeShell from './DevoteeShell';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';

export default function DevoteeDonations() {
  const { t } = useLanguage();
  const { currentUser, donations } = useTempleStore();

  const myDonations = donations.filter(
    (d) => d.devoteeId === (currentUser?.id || 'dev-1') || d.donorName === currentUser?.name
  );
  const total = myDonations.reduce((acc, d) => acc + d.amount, 0);

  return (
    <DevoteeShell title={t('Donation History', 'நன்கொடை வரலாறு')}>
      <Card surface="cream" hover={false} className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#806F63]">
            {t('Cumulative Contributions', 'மொத்த நன்கொடை')}
          </p>
          <p className="font-display text-3xl font-semibold text-[#B8731B] mt-1">
            LKR {total.toLocaleString('en-US')}
          </p>
        </div>
        <Button to="/donations" variant="primary" size="md">
          {t('Make a New Donation', 'புதிய நன்கொடை அளிக்க')}
        </Button>
      </Card>

      <Card surface="white" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EDE0C8] text-xs uppercase text-[#806F63]">
                <th className="py-3 pr-4">Receipt No</th>
                <th className="py-3 pr-4">Purpose</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE0C8]/70">
              {myDonations.map((d) => (
                <tr key={d.id}>
                  <td className="py-3.5 pr-4 font-medium">{d.receiptNo}</td>
                  <td className="py-3.5 pr-4">
                    <StatusBadge tone="gold">{d.purpose}</StatusBadge>
                  </td>
                  <td className="py-3.5 pr-4 text-[#806F63]">{d.date}</td>
                  <td className="py-3.5 text-right font-semibold text-[#B8731B]">
                    LKR {d.amount.toLocaleString('en-US')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DevoteeShell>
  );
}
