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
import { Boxes, Package, ShoppingCart, Wallet } from 'lucide-react';
import { StatCard, Panel } from '@/components/dashboard/widgets';
import { Badge, Progress } from '@/components/ui';
import {
  expenseTotal,
  last6MonthsLabels,
  monthlyExpense,
  orders,
  products,
  salesByMonth,
} from '@/lib/data';
import { formatCompactRupiah, formatRupiah } from '@/lib/utils';

const totalSold = products.reduce((sum, p) => sum + p.sold, 0);
const unsold = products.filter((p) => p.status === 'belum-terjual').length;
const totalRevenue = orders
  .filter((o) => o.status === 'completed')
  .reduce((sum, o) => sum + o.amount, 0);
const netProfit = totalRevenue - expenseTotal;

const chartData = last6MonthsLabels().map((label, i) => ({
  month: label,
  revenue: salesByMonth[i] ?? 0,
  expense: monthlyExpense[i] ?? 0,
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

function OrderList() {
  const recent = [...orders]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  return (
    <div className="space-y-2">
      {recent.map((o) => (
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
          <p className="font-semibold text-ink">{formatRupiah(o.amount)}</p>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Products"
          value={String(products.length)}
          delta="8 produk aktif"
          icon={Package}
        />
        <StatCard
          title="Total Sold"
          value={String(totalSold)}
          delta="produk terjual"
          icon={ShoppingCart}
        />
        <StatCard
          title="Unsold Products"
          value={String(unsold)}
          delta="perlu dipromosikan"
          icon={Package}
          tone="amber"
        />
        <StatCard
          title="Total Revenue"
          value={formatCompactRupiah(totalRevenue)}
          delta={`Net profit ${formatCompactRupiah(netProfit)}`}
          icon={Wallet}
          tone="blue"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Sales Analytics" subtitle="Pendapatan & pengeluaran per bulan">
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
        <Panel title="Profit & Loss" subtitle="Perbandingan per bulan">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted">
                  <th className="pb-2 pr-4 font-medium">Bulan</th>
                  <th className="pb-2 pr-4 font-medium">Pendapatan</th>
                  <th className="pb-2 pr-4 font-medium">Pengeluaran</th>
                  <th className="pb-2 font-medium">Net Profit</th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((row) => {
                  const net = row.revenue - row.expense;
                  return (
                    <tr key={row.month} className="border-t border-line">
                      <td className="py-2 pr-4 text-ink">{row.month}</td>
                      <td className="py-2 pr-4 text-emerald-400">{formatCompactRupiah(row.revenue)}</td>
                      <td className="py-2 pr-4 text-danger">{formatCompactRupiah(row.expense)}</td>
                      <td className="py-2 text-muted">{formatCompactRupiah(net)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Recent Sales" subtitle="5 order terbaru">
          <OrderList />
        </Panel>
        <Panel
          title="Product Management"
          subtitle="Produk teratas"
          actions={
            <a href="/admin/products" className="text-sm text-emerald-400 hover:text-emerald-300">
              Lihat semua
            </a>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted">
                  <th className="pb-2 pr-4 font-medium">Produk</th>
                  <th className="pb-2 pr-4 font-medium">Kategori</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {[...products]
                  .sort((a, b) => b.sold - a.sold)
                  .slice(0, 5)
                  .map((p) => (
                    <tr key={p.id} className="border-t border-line">
                      <td className="py-2 pr-4 text-ink">{p.name}</td>
                      <td className="py-2 pr-4 text-muted">{p.category}</td>
                      <td className="py-2">
                        <Badge tone={p.status === 'terjual' ? 'emerald' : 'amber'}>
                          {p.status === 'terjual' ? 'Terjual' : 'Belum Terjual'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Inventory Overview" subtitle="Stok produk">
          <div className="space-y-3">
            {[...products]
              .sort((a, b) => a.stock - b.stock)
              .map((p) => (
                <div key={p.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink">{p.name}</span>
                    <span className="text-muted">Stok: {p.stock}</span>
                  </div>
                  <Progress
                    value={p.stock}
                    max={25}
                    className="mt-1"
                    color={p.stock === 0 ? 'bg-danger' : 'bg-emerald-500'}
                  />
                </div>
              ))}
          </div>
        </Panel>
        <Panel title="Keuangan" subtitle="Ringkasan">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted">Total Revenue</span>
              <span className="font-semibold text-ink">{formatRupiah(totalRevenue)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Total Expenses</span>
              <span className="font-semibold text-ink">{formatRupiah(expenseTotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Net Profit</span>
              <span className="font-semibold text-emerald-400">{formatRupiah(netProfit)}</span>
            </div>
            <div className="flex items-center gap-2 pt-2 text-xs text-muted">
              <Boxes size={14} /> Data bersumber dari mock data
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
