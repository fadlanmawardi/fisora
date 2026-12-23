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
import { spendingCategories, last6MonthsLabels, monthlyIncome, monthlyExpense } from '@/lib/data';
import { formatCompactRupiah, formatRupiah } from '@/lib/utils';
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

export default function ReportsPage() {
  const labels = last6MonthsLabels();
  const chartData = labels.map((label, i) => ({
    month: label,
    income: monthlyIncome[i] ?? 0,
    expense: monthlyExpense[i] ?? 0,
  }));
  const pieData = spendingCategories.map((c) => ({
    name: c.name,
    value: c.amount,
  }));
  const totalExpense = spendingCategories.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Pendapatan vs Pengeluaran" subtitle="Perbandingan bulanan">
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
              <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#f87171" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>
        <Panel title="Kategori Pengeluaran" subtitle="Proporsi pengeluaran">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={2}
              >
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Panel>
      </div>

      <Panel title="Ringkasan Bulanan" subtitle="Pendapatan, pengeluaran, dan selisih">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted">
                <th className="pb-2 pr-4 font-medium">Bulan</th>
                <th className="pb-2 pr-4 font-medium">Pemasukan</th>
                <th className="pb-2 pr-4 font-medium">Pengeluaran</th>
                <th className="pb-2 font-medium">Selisih</th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((row) => {
                const diff = row.income - row.expense;
                return (
                  <tr key={row.month} className="border-t border-line">
                    <td className="py-2 pr-4 text-ink">{row.month}</td>
                    <td className="py-2 pr-4 text-emerald-400">{formatRupiah(row.income)}</td>
                    <td className="py-2 pr-4 text-danger">{formatRupiah(row.expense)}</td>
                    <td className="py-2 text-muted">{formatRupiah(diff)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-muted">Total pengeluaran: {formatRupiah(totalExpense)}</p>
        </div>
      </Panel>
    </div>
  );
}
