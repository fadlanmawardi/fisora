'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { products, salesByMonth, last6MonthsLabels, monthlyExpense } from '@/lib/data';
import { formatCompactRupiah } from '@/lib/utils';
import { Panel } from '@/components/dashboard/widgets';

const PIE_COLORS = ['#10b981', '#34d399', '#059669', '#6ee7b7', '#4ade80'];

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

export default function AdminReportsPage() {
  const chartData = last6MonthsLabels().map((label, i) => ({
    month: label,
    revenue: salesByMonth[i] ?? 0,
    expense: monthlyExpense[i] ?? 0,
  }));
  const categoryData = ['Software', 'Hardware', 'Layanan'].map((cat) => ({
    name: cat,
    value: products.filter((p) => p.category === cat).reduce((sum, p) => sum + p.sold, 0),
  }));
  const topProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Pendapatan vs Pengeluaran" subtitle="Sales & expense per bulan">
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
              <Bar dataKey="expense" fill="#f87171" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>
        <Panel title="Penjualan per Kategori" subtitle="Total item terjual">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={2}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Panel>
      </div>
      <Panel title="Top Produk Terlaris" subtitle="Berdasarkan jumlah terjual">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="pb-2 pr-4 font-medium">Produk</th>
              <th className="pb-2 pr-4 font-medium">Kategori</th>
              <th className="pb-2 pr-4 font-medium">Harga</th>
              <th className="pb-2 font-medium">Terjual</th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="py-2 pr-4 text-ink">{p.name}</td>
                <td className="py-2 pr-4 text-muted">{p.category}</td>
                <td className="py-2 pr-4 text-ink">{formatCompactRupiah(p.price)}</td>
                <td className="py-2 text-ink">{p.sold}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
