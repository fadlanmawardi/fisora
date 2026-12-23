import { Activity, BarChart3, Package, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui';

const features = [
  { icon: Activity, title: 'Analitik Real-time', desc: 'Pantau saldo, pemasukan, dan pengeluaran secara langsung dari dashboard utama.' },
  { icon: Sparkles, title: 'AI Assistant', desc: 'Tanyakan apa saja, asisten AI membantu analisis keuangan dan sales Anda.' },
  { icon: Package, title: 'Manajemen Inventor', desc: 'Atur produk, stok, harga, dan status penjualan dalam satu tempat.' },
  { icon: ShieldCheck, title: 'Keamanan Data', desc: 'Enkripsi end-to-end dan kontrol akses berdasarkan peran (User, Admin, Super Admin).' },
  { icon: BarChart3, title: 'Laporan Instan', desc: 'Grafik ringkasan bulanan untuk keuangan pribadi dan performa bisnis.' },
  { icon: Smartphone, title: 'Responsif Penuh', desc: 'Tampilan optimal di desktop, tablet, dan mobile tanpa kehilangan fungsi.' },
];

export function Features() {
  return (
    <section id="fitur" className="border-y border-line py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="emerald">Fitur</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Fitur Unggulan FISORA
          </h2>
          <p className="mt-4 text-base text-muted">
            Semua yang Anda butuhkan untuk mengelola keuangan pribadi dan bisnis dalam satu platform.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_20px_50px_-20px_rgba(16,185,129,0.25)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
