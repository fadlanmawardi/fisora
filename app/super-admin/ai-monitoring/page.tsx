'use client';

import { Activity, Clock, MessageSquare, Timer, Wifi } from 'lucide-react';
import { Panel, StatCard } from '@/components/dashboard/widgets';

const hourly = [42, 58, 35, 61, 74, 68, 52, 47, 63, 81, 90, 77, 55, 49, 66, 72, 88, 95, 70, 64];

const stats = [
  { title: 'Total Messages', value: '1.284.000', icon: MessageSquare },
  { title: 'Avg. Response', value: '1.8s', icon: Timer },
  { title: 'Active Sessions', value: '34', icon: Wifi },
  { title: 'Error Rate', value: '0.4%', icon: Activity },
];

export default function AIMonitoringPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <StatCard key={s.title} title={s.title} value={s.value} icon={Icon} />
          );
        })}
      </div>
      <Panel title="Messages per Hour" subtitle="Aktivitas AI">
        <div className="flex h-48 items-end gap-1.5">
          {hourly.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-500"
              style={{ height: `${h}%` }}
              title={`${h}`}
            />
          ))}
        </div>
      </Panel>
      <Panel title="Recent AI Activity">
        <div className="space-y-2">
          {[
            { user: 'Citra Dewi', action: 'Bertanya: dana saya bulan ini' },
            { user: 'Dodi Pratama', action: 'Request analisis penjualan' },
            { user: 'Alya Rahman', action: 'Menggunakan Sales Assistant' },
          ].map((a) => (
            <div
              key={a.user}
              className="flex items-center justify-between rounded-xl border border-line bg-surface2 px-4 py-3 text-sm"
            >
              <span className="text-ink">{a.user}</span>
              <span className="text-muted">{a.action}</span>
            </div>
          ))}
        </div>
      </Panel>
      <div className="flex items-center gap-2 text-xs text-muted">
        <Clock size={14} /> Data simulasi untuk pengembangan frontend
      </div>
    </div>
  );
}
