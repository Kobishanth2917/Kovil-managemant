import { CheckCircle2, PlayCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useTempleStore } from '../../hooks/useTempleStore';
import PriestShell from './PriestShell';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';

export default function PriestSchedule() {
  const { t } = useLanguage();
  const { bookings, updateBookingStatus } = useTempleStore();

  return (
    <PriestShell title={t("Today's Pooja Schedule", 'இன்றைய பூஜை அட்டவணை')}>
      <Card surface="white" hover={false}>
        <div className="space-y-3">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#EDE0C8] bg-[#FFF5E6]/45 p-4"
            >
              <div className="flex items-center gap-4">
                <span className="rounded-lg bg-[#FFFDF7] border border-[#D8B86A]/55 px-3 py-1.5 text-sm font-semibold text-[#B8731B] min-w-[96px] text-center">
                  {b.time}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#4A3B32]">
                    {b.poojaName}
                  </h3>
                  <p className="text-xs text-[#806F63]">
                    {b.devoteeName} • {b.date} ({b.id})
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={b.status} />
                {b.status === 'Pending' && (
                  <Button
                    variant="sage"
                    size="sm"
                    onClick={() => updateBookingStatus(b.id, 'Accepted')}
                  >
                    {t('Accept', 'ஏற்க')}
                  </Button>
                )}
                {b.status === 'Accepted' && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => updateBookingStatus(b.id, 'In Progress')}
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-[#D18E32]" />
                    {t('Start Pooja', 'தொடங்கு')}
                  </Button>
                )}
                {b.status === 'In Progress' && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      updateBookingStatus(b.id, 'Completed', 'Ritual completed cleanly.')
                    }
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {t('Complete Pooja', 'நிறைவு')}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PriestShell>
  );
}
