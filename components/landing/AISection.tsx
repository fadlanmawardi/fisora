import { Bot, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui';

const contexts = [
  { role: 'User', desc: 'Personal Finance Assistant' },
  { role: 'Admin', desc: 'Sales Assistant' },
  { role: 'Super Admin', desc: 'Platform Assistant' },
];

export function AISection() {
  return (
    <section id="ai" className="border-y border-line py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Badge tone="emerald">FISORA AI</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Asisten AI yang mengerti konteks Anda
            </h2>
            <p className="mt-4 text-base text-muted">
              FISORA AI tersedia dalam tiga konteks: Personal Finance Assistant untuk pengguna, Sales Assistant untuk admin, dan Platform Assistant untuk super admin.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {contexts.map((ctx) => (
                <span
                  key={ctx.role}
                  className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted"
                >
                  <span className="font-semibold text-ink">{ctx.role}</span> — {ctx.desc}
                </span>
              ))}
            </div>
            <div className="mt-8 flex gap-2">
              <a href="#ai" className="rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface2">
                Lihat demo
              </a>
              <a
                href="/ai?role=user"
                className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-[#0b1210] transition-colors hover:bg-emerald-400"
              >
                Buka AI
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Bot size={16} className="text-emerald-400" />
              <span className="text-sm font-semibold text-ink">fisora-ai</span>
            </div>
            <div className="space-y-3 p-4">
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-emerald-500/15 border border-emerald-500/30 px-3 py-2 text-xs text-ink">
                  Jelaskan dana saya hari ini
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-surface2 border border-line px-3 py-2 text-xs text-ink">
                  Dina total <span className="text-emerald-400">Rp 84,5 M</span> dengan pemasukan <span className="text-emerald-400">Rp 63,4 M</span> dan pengeluaran <span className="text-danger">Rp 29,1 M</span>.
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-surface2 border border-line px-3 py-2 text-xs text-ink">
                  Pengeluaran terbesar ada di kategori Makanan.
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <Sparkles size={14} className="text-emerald-400" />
                <span>Suggestion: “Rekapkan pengeluaran bulan ini”</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
