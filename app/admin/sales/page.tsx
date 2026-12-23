'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Package, ShoppingCart, Wallet } from 'lucide-react';
import { StatCard, Panel } from '@/components/dashboard/widgets';
import { Badge } from '@/components/ui';
import { last6MonthsLabels, orders, salesByMonth } from '@/lib/data';
import { formatCompactRupiah, formatRupiah } from '@/lib/utils';

const completed = orders.filter((o) => o.status === 'completed');
const totalRevenue = completed.reduce((sum, o) => sum + o.amount, 0);
const pending = orders.filter((o) => o.status === 'pending');

const chartData = last6MonthsLabels().map((label, i) => ({
  month: label,
  revenue: salesByMonth[i] ?? 0,
}));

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

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={formatCompactRupiah(totalRevenue)}
          delta="8 order selesai"
          icon={Wallet}
        />
        <StatCard
          title="Total Orders"
          value={String(orders.length)}
          delta="termasuk dibatalkan"
          icon={ShoppingCart}
        />
        <StatCard
          title="Pending Orders"
          value={String(pending.length)}
          delta="menunggu pembayaran"
          icon={Package}
          tone="amber"
        />
        <StatCard
          title="Avg. Order"
          value={formatCompactRupiah(totalRevenue / Math.max(1, completed.length))}
          delta="per order selesai"
          icon={Package}
          tone="blue"
        />
      </div>

      <Panel title="Sales Analytics" subtitle="Pendapatan per bulan">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1c2a24" />
            <XAxis dataKey="month" stroke="#8fa79b" fontSize={12} />
            <YAxis
              stroke="#8fa79b"
              fontSize={12}
              tickFormatter={(v: number) => formatCompactRupiah(v)}
              width={70}
            />
            <Tooltip {...tooltipStyle} />
            <Legend />
            <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Panel>

      <Panel title="Recent Sales" subtitle="5 order terbaru">
        <div className="space-y-2">
          {[...orders]
            .sort((a, b) => b.date.localeCompare(a.date))
            .slice(0, 5)
            .map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface2 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-ink">{o.product}</p>
                  <p className="text-xs text-muted">
                    {o.customer} · {o.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-ink">{formatRupiah(o.amount)}</span>
                  <Badge
                    tone={
                      o.status === 'completed'
                        ? 'emerald'
                        : o.status === 'pending'
                          ? 'amber'
                          : 'gray'
                    }
                  >
                    {o.status === 'completed' ? 'Completed' : o.status === 'pending' ? 'Pending' : 'Cancelled'}
                  </Badge>
                </div>
              </div>
            ))}
        </div>
      </Panel>
    </div>
  );
}
