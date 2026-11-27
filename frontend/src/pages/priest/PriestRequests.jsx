import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import PriestShell, { PriestRequestList } from './PriestShell';
import Card from '../../components/Card';

export default function PriestRequests() {
  const { t } = useLanguage();
  const { bookings } = useTempleStore();

  const pending = bookings.filter((b) => b.status === 'Pending');

  return (
    <PriestShell title={t('Pending Pooja Requests', 'நிலுவையில் உள்ள வேண்டுகோள்கள்')}>
      {pending.length === 0 ? (
        <Card surface="cream" hover={false} className="text-center py-12">
          <p className="text-sm text-[#806F63]">
            {t('All pooja requests have been reviewed.', 'நிலுவையில் வேண்டுகோள்கள் எதுவும் இல்லை.')}
          </p>
        </Card>
      ) : (
        <PriestRequestList items={pending} />
      )}
    </PriestShell>
  );
}
