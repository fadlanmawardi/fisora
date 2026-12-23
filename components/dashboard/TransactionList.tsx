import {
  Briefcase,
  Car,
  Clapperboard,
  GraduationCap,
  HeartPulse,
  MoreHorizontal,
  Receipt,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { formatDate, formatRupiah } from '@/lib/utils';
import type { Transaction } from '@/lib/types';

const categoryIcons: Record<string, LucideIcon> = {
  Gaji: Briefcase,
  Makanan: UtensilsCrossed,
  Transportasi: Car,
  Tagihan: Receipt,
  Pendidikan: GraduationCap,
  Hiburan: Clapperboard,
  Kesehatan: HeartPulse,
  Lainnya: MoreHorizontal,
};

interface TransactionListProps {
  transactions: Transaction[];
  limit?: number;
}

export function TransactionList({ transactions, limit }: TransactionListProps) {
  const items = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit ?? transactions.length);

  if (items.length === 0) {
    return <p className="py-8 text-center text-sm text-muted">Tidak ada transaksi</p>;
  }

  return (
    <div className="space-y-2">
      {items.map((t) => {
        const Icon = categoryIcons[t.category] ?? MoreHorizontal;
        const isIncome = t.type === 'income';
        return (
          <div
            key={t.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface2 px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  isIncome
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-danger/10 text-danger'
                }`}
              >
                <Icon size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-ink">{t.description}</p>
                <p className="text-xs text-muted">
                  {formatDate(t.date)} · {t.category}
                </p>
              </div>
            </div>
            <p
              className={`text-sm font-semibold whitespace-nowrap ${
                isIncome ? 'text-emerald-400' : 'text-danger'
              }`}
            >
              {isIncome ? '+' : '-'}
              {' '}
              {formatRupiah(t.amount)}
            </p>
          </div>
        );
      })}
    </div>
  );
}
