'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { StatCard, Panel } from '@/components/dashboard/widgets';
import { Badge } from '@/components/ui';
import { admins, activities, userGrowth, users } from '@/lib/data';

const activeUsers = users.filter((u) => u.status === 'active').length;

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

export default function SuperAdminDashboard() {
  const byRole = ['Admin', 'Super Admin', 'User'].map((role) => ({
    name: role,
    value: users.filter((u) => u.role === role).length,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Users"
          value={String(users.length)}
          delta="+18% dari bulan lalu"
          icon={Users}
        />
        <StatCard
          title="Total Admins"
          value={String(admins.length)}
          delta="2 super admin"
          icon={ShieldCheck}
        />
        <StatCard
          title="Active Users"
          value={String(activeUsers)}
          delta={`${users.length - activeUsers} tidak aktif`}
          icon={Users}
          tone="blue"
        />
        <StatCard
          title="Platform Growth"
          value="+18%"
          delta="pertumbuhan pengguna"
          icon={TrendingUp}
          tone="amber"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Platform Overview" subtitle="Pengguna baru per bulan">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={userGrowth.map((v, i) => ({ month: i + 1, users: v }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c2a24" />
              <XAxis dataKey="month" stroke="#8fa79b" fontSize={12} />
              <YAxis stroke="#8fa79b" fontSize={12} />
              <Tooltip {...tooltipStyle} />
              <Legend />
              <Area type="monotone" dataKey="users" stroke="#10b981" fill="#10b981" fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Panel>
        <Panel title="User Analytics" subtitle="Karakter pengguna">
          <div className="space-y-3">
            {byRole.map((r) => (
              <div key={r.name}>
                <div className="flex justify-between text-sm">
                  <span className="text-ink">{r.name}</span>
                  <span className="text-muted">{r.value} user</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Recent Activities" subtitle="Aktivitas terbaru">
          <div className="space-y-2">
            {[...activities]
              .sort((a, b) => b.time.localeCompare(a.time))
              .slice(0, 5)
              .map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface2 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-ink">{a.action}</p>
                    <p className="text-xs text-muted">
                      {a.actor} → {a.target}
                    </p>
                  </div>
                  <Badge tone="gray">{a.category}</Badge>
                </div>
              ))}
          </div>
        </Panel>
        <Panel title="Admin Management" subtitle="Daftar admin">
          <div className="space-y-2">
            {admins.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface2 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-ink">{a.name}</p>
                  <p className="text-xs text-muted">{a.email}</p>
                </div>
                <Badge tone={a.scope === 'super' ? 'violet' : 'blue'}>
                  {a.scope === 'super' ? 'Super Admin' : 'Admin'}
                </Badge>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
