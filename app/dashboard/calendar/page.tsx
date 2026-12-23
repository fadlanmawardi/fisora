import { CalendarPreview } from '@/components/dashboard/CalendarPreview';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { transactions } from '@/lib/data';

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-base font-semibold text-ink">Kalender Bulan Ini</h2>
        <CalendarPreview transactions={transactions} />
      </div>
      <div className="rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-base font-semibold text-ink">Transaksi Terkait</h2>
        <TransactionList transactions={transactions} />
      </div>
    </div>
  );
}
