import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui';

const points = [
  'Dashboard terpadu untuk keuangan pribadi dan manajemen bisnis',
  'AI assistant dengan konteks khusus: User, Admin, dan Super Admin',
  'Modal, form, pencarian, dan filter berfungsi dengan data lokal',
  'Desain dark premium dengan aksen emerald dan animasi halus',
];

export function WhySection() {
  return (
    <section id="keunggulan" className="border-y border-line py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="emerald">Keunggulan</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Kenapa FISORA?
          </h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <div key={point} className="rounded-2xl border border-line bg-surface p-6">
              <CheckCircle2 size={22} className="text-emerald-400" />
              <p className="mt-3 text-sm leading-relaxed text-ink">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
