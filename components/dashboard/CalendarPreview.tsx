import type { Transaction } from '@/lib/types';

const weekdayLabels = ['Min', 'Sen', 'Sel', 'Rabu', 'Kum', 'Jum', 'Sab'];

interface CalendarPreviewProps {
  transactions: Transaction[];
}

export function CalendarPreview({ transactions }: CalendarPreviewProps) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const daysWithTx = new Set(
    transactions
      .filter((t) => {
        const d = new Date(`${t.date}T00:00:00`);
        return d.getFullYear() === year && d.getMonth() === month;
      })
      .map((t) => new Date(`${t.date}T00:00:00`).getDate())
  );

  const cells: Array<number | null> = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div>
      <div className="mb-3 text-center">
        <p className="text-sm font-semibold text-ink">
          {now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
        </p>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-muted">
        {weekdayLabels.map((d) => (
          <div key={d} className="py-1">{d}</div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <div key={i} />;
          const hasTx = daysWithTx.has(day);
          return (
            <div
              key={i}
              className={`flex h-9 items-center justify-center rounded-lg text-xs ${
                hasTx
                  ? 'bg-emerald-500/20 font-semibold text-emerald-300'
                  : 'text-muted'
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted">Hari dengan transaksi tercatat disorot hijau.</p>
    </div>
  );
}
