import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const bars = [42, 58, 45, 70, 62, 85];

function DashboardPreview() {
  return (
    <div className="relative">
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-2xl shadow-emerald-500/5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-ink">Preview Dashboard</p>
          <span className="text-xs text-muted">live</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: 'Total Balance', value: 'Rp 84,5 M' },
            { label: 'Total Income', value: 'Rp 63,4 M' },
            { label: 'Total Expenses', value: 'Rp 29,1 M' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-line bg-surface2 p-3">
              <p className="text-[11px] text-muted">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-ink">{item.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <p className="text-sm font-semibold text-ink">Income vs Expense</p>
          <div className="mt-3 flex h-24 items-end gap-2">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-500"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {[
            { name: 'Gaji PT Contoh', type: 'income' },
            { name: 'Makan kantor', type: 'expense' },
            { name: 'Langganan software', type: 'expense' },
          ].map((item) => (
            <div key={item.name} className="flex items-center justify-between text-xs">
              <span className="text-muted">{item.name}</span>
              <span
                className={`font-medium ${item.type === 'income' ? 'text-emerald-400' : 'text-danger'}`}
              >
                {item.type === 'income' ? '+' : '-'}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -right-4 -top-6 hidden animate-float-slow rounded-2xl border border-line bg-surface p-4 shadow-2xl lg:block">
        <p className="text-xs text-muted">Savings Rate</p>
        <p className="text-lg font-semibold text-emerald-400">74%</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Platform Keuangan & Bisnis
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Kelola keuangan pribadi dan bisnis Anda,{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                semuanya dalam satu tempat
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              FISORA menggabungkan manajemen keuangan pribadi, manajemen produk dan penjualan, serta AI assistant dalam satu platform dark premium yang elegan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#0b1210] transition-colors hover:bg-emerald-400"
              >
                Lihat Demo Dashboard <ArrowRight size={16} />
              </Link>
              <Link
                href="/ai?role=user"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface2"
              >
                Coba AI Assistant
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {['AR', 'BW', 'CU', 'DJ'].map((initial) => (
                  <div
                    key={initial}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0b1210] bg-surface2 text-[11px] font-semibold text-muted"
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-medium">8.000+ pengguna aktif</p>
                <p className="text-muted">RATING 4.9/5</p>
              </div>
            </div>
          </div>
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
