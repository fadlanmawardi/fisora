import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-600/20 via-surface to-surface p-12 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Mulai kelola keuangan Anda hari ini
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted">
            Buat akses demo dan eksplorasi dashboard keuangan pribadi, manajemen bisnis, dan AI assistant.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#0b1210] transition-colors hover:bg-emerald-400"
            >
              Buka Dashboard <ArrowRight size={16} />
            </Link>
            <Link
              href="/ai?role=user"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface2"
            >
              Coba AI
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
