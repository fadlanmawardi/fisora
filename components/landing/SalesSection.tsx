import { Check, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui';

const points = [
  'Kelola produk, harga, biaya, stok, dan status penjualan',
  'Pantau penjualan harian, mingguan, dan bulanan',
  'Manajemen inventori dan rekap produk terlaris',
  'AI assistant untuk insight sales dalam konteks Admin',
];

const products = [
  { name: 'Aplikasi Kasir Pro', category: 'Software', status: 'Terjual' },
  { name: 'POS Tablet', category: 'Hardware', status: 'Terjual' },
  { name: 'Integrasi API', category: 'Layanan', status: 'Terjual' },
  { name: 'Analisis Keuangan', category: 'Software', status: 'Belum Terjual' },
];

export function SalesSection() {
  return (
    <section id="bisnis" className="border-y border-line py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <Badge tone="emerald">Manajemen Bisnis</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Manajemen bisnis & penjualan
          </h2>
          <p className="mt-4 text-base text-muted">
            Atur produk, pantau inventori, dan analisis penjualan dalam satu tempat untuk bisnis Anda.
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
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <p className="text-sm font-semibold text-ink">Produk Terkini</p>
          <div className="mt-4 space-y-2">
            {products.map((product) => (
              <div
                key={product.name}
                className="flex items-center justify-between rounded-xl border border-line bg-surface2 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-ink">{product.name}</p>
                  <p className="text-xs text-muted">{product.category}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    product.status === 'Terjual'
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-warning/10 text-warning'
                  }`}
                >
                  {product.status}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-line bg-surface2 p-3 text-sm">
            <TrendingUp size={16} className="text-emerald-400" />
            <span className="text-muted">Penjualan mingguan meningkat 18%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
