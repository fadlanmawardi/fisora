'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PiggyBank, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { StatCard, Panel } from '@/components/dashboard/widgets';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { CalendarPreview } from '@/components/dashboard/CalendarPreview';
import { Progress } from '@/components/ui';
import {
  balanceTotal,
  budgets,
  expenseTotal,
  incomeTotal,
  last6MonthsLabels,
  monthlyExpense,
  monthlyIncome,
  savingsGoals,
  spendingCategories,
  transactions,
} from '@/lib/data';
import { formatCompactRupiah, formatRupiah } from '@/lib/utils';

const chartData = last6MonthsLabels().map((label, i) => ({
  month: label,
  income: monthlyIncome[i] ?? 0,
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

export default function UserDashboard() {
  const savingsRate = Math.round(
    ((incomeTotal - expenseTotal) / incomeTotal) * 100
  );
  const totalSpent = spendingCategories.reduce((sum, c) => sum + c.amount, 0);
  const maxCategory = Math.max(...spendingCategories.map((c) => c.amount));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Balance"
          value={formatRupiah(balanceTotal)}
          delta="+12,4% dari bulan lalu"
          icon={Wallet}
        />
        <StatCard
          title="Total Income"
          value={formatRupiah(incomeTotal)}
          delta="+8,2% dari bulan lalu"
          icon={TrendingUp}
        />
        <StatCard
          title="Total Expenses"
          value={formatRupiah(expenseTotal)}
          delta="-3,1% dari bulan lalu"
          icon={TrendingDown}
        />
        <StatCard
          title="Savings Rate"
          value={`${savingsRate}%`}
          delta="Target minimal 70%"
          icon={PiggyBank}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel
          title="Financial Overview"
          subtitle="Pemasukan & pengeluaran per bulan"
        >
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
              <Area
                type="monotone"
                dataKey="income"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.15}
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="expense"
                stroke="#f87171"
                fill="#f87171"
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Panel>
        <Panel
          title="Income vs Expense Chart"
          subtitle="Perbandingan bulanan"
        >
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
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Recent Transactions" subtitle="6 transaksi terbaru">
          <TransactionList transactions={transactions} limit={6} />
        </Panel>
        <Panel title="Spending Categories" subtitle="Pengeluaran per kategori">
          <div className="space-y-5">
            {spendingCategories.map((category) => (
              <div key={category.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink">{category.name}</span>
                  <span className="text-muted">
                    {formatRupiah(category.amount)}
                  </span>
                </div>
                <Progress
                  value={category.amount}
                  max={maxCategory}
                  className="mt-2"
                />
              </div>
            ))}
            <p className="text-xs text-muted">
              Total pengeluaran: {formatRupiah(totalSpent)}
            </p>
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Monthly Budget" subtitle="Anggaran bulanan aktif">
          <div className="space-y-5">
            {budgets.map((budget) => {
              const pct = Math.round((budget.used / budget.limit) * 100);
              return (
                <div key={budget.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink">{budget.name}</span>
                    <span className="text-muted">
                      {formatRupiah(budget.used)} / {formatRupiah(budget.limit)}
                    </span>
                  </div>
                  <Progress value={budget.used} max={budget.limit} className="mt-2" />
                  <p className="mt-1 text-xs text-muted">{pct}% dari anggaran</p>
                </div>
              );
            })}
          </div>
        </Panel>
        <Panel title="Savings Goals" subtitle="Target tabungan">
          <div className="space-y-5">
            {savingsGoals.map((goal) => {
              const pct = Math.round((goal.current / goal.target) * 100);
              return (
                <div key={goal.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink">{goal.title}</span>
                    <span className="text-muted">
                      {formatRupiah(goal.current)} / {formatRupiah(goal.target)}
                    </span>
                  </div>
                  <Progress value={goal.current} max={goal.target} className="mt-2" />
                  <p className="mt-1 text-xs text-muted">{pct}% dari target</p>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      <Panel title="Calendar Preview" subtitle="Transaksi pada bulan berjalan">
        <CalendarPreview transactions={transactions} />
      </Panel>
    </div>
  );
}
