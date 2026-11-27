import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import PriestShell from './PriestShell';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';

export default function PriestCompleted() {
  const { t } = useLanguage();
  const { bookings } = useTempleStore();

  const completed = bookings.filter((b) => b.status === 'Completed');

  return (
    <PriestShell title={t('Completed Poojas', 'நிறைவடைந்த பூஜைகள்')}>
      {completed.length === 0 ? (
        <Card surface="cream" hover={false} className="text-center py-12">
          <p className="text-sm text-[#806F63]">
            {t('No completed poojas recorded yet.', 'நிறைவடைந்த பூஜைகள் இன்னும் இல்லை.')}
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {completed.map((b) => (
            <Card key={b.id} surface="white">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs text-[#806F63]">{b.id}</span>
                  <h3 className="font-display text-xl font-semibold text-[#4A3B32]">
                    {b.poojaName}
                  </h3>
                </div>
                <StatusBadge status="Completed" />
              </div>
              <p className="mt-2 text-sm text-[#806F63]">
                {b.devoteeName} • {b.completedAt || `${b.date} ${b.time}`}
              </p>
              {b.priestNote && (
                <p className="mt-3 rounded-xl bg-[#EEF2E4]/70 border border-[#A8B58A]/45 p-3 text-xs text-[#4A3B32]">
                  <strong>{t('Priest Note:', 'குறிப்பு:')}</strong> {b.priestNote}
                </p>
              )}
            </Card>
          ))}
        </div>
      )}
    </PriestShell>
  );
}
