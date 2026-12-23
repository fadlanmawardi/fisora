'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { userGrowth, users } from '@/lib/data';
import { Panel } from '@/components/dashboard/widgets';

const data = userGrowth.map((v, i) => ({ month: i + 1, users: v }));

const tooltipStyle = {
  contentStyle: {
    background: '#101a16',
    border: '1px solid #1c2a24',
    borderRadius: '12px',
    color: '#e9f2ec',
  },
  labelStyle: { color: '#e9f2ec', fontWeight: 600 },
  itemStyle: { color: '#8fa79b' },
};

export default function SuperAdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <Panel title="Platform Growth" subtitle="Pengguna baru per bulan">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1c2a24" />
            <XAxis dataKey="month" stroke="#8fa79b" fontSize={12} />
            <YAxis stroke="#8fa79b" fontSize={12} />
            <Tooltip {...tooltipStyle} />
            <Area type="monotone" dataKey="users" stroke="#10b981" fill="#10b981" fillOpacity={0.15} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </Panel>
      <Panel title="User Terbaru" subtitle="Berdasarkan waktu aktif terakhir">
        <div className="space-y-2">
          {[...users]
            .sort((a, b) => b.lastActive.localeCompare(a.lastActive))
            .slice(0, 5)
            .map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between rounded-xl border border-line bg-surface2 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-ink">{u.name}</p>
                  <p className="text-xs text-muted">{u.email}</p>
                </div>
                <span className="text-sm text-muted">{u.lastActive}</span>
              </div>
            ))}
        </div>
      </Panel>
    </div>
  );
}
