import { Check, Wallet } from 'lucide-react';
import { Badge, Progress } from '@/components/ui';

const points = [
  'Ringkasan saldo, pemasukan, dan pengeluaran harian',
  'Komparasi pemasukan vs pengeluaran per bulan',
  'Budget bulanan dan target tabungan yang dapat dikelola',
  "Assistant AI untuk analisis keuangan pribadi",
];

export function PersonalFinance() {
  return (
    <section id="keuangan" className="border-y border-line py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <Badge tone="emerald">Keuangan Pribadi</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Kontrol keuangan pribadi Anda
          </h2>
          <p className="mt-4 text-base text-muted">
            Lacak pendapatan dan pengeluaran, tetapkan anggaran bulanan, dan capai target tabungan dengan dashboard yang ringkas dan elegan.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  <Check size={14} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <a
            href="/dashboard/budget"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface2"
          >
            Buka halaman Budget <Wallet size={16} />
          </a>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Total Balance</p>
            <Wallet size={18} className="text-emerald-400" />
          </div>
          <p className="mt-2 text-3xl font-semibold text-ink">Rp 84,5 M</p>
          <div className="mt-6 space-y-4">
            {[
              { label: 'Pemasukan', value: 63.4, color: 'bg-emerald-400' },
              { label: 'Pengeluaran', value: 29.1, color: 'bg-danger' },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-xs text-muted">
                  <span>{row.label}</span>
                  <span>Rp {row.value}M</span>
                </div>
                <Progress value={row.value} max={100} className="mt-1.5" color={row.color} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
