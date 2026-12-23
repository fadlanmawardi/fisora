'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Badge, Input, Select } from '@/components/ui';
import { orders } from '@/lib/data';
import { formatRupiah } from '@/lib/utils';

const statusTone = {
  completed: 'emerald',
  pending: 'amber',
  cancelled: 'gray',
} as const;

export default function OrdersPage() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      const matchesQuery =
        q === '' || o.id.toLowerCase().includes(q) || o.product.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q);
      const matchesStatus = status === 'all' || o.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari order, produk, pelanggan..."
            className="pl-9"
          />
        </div>
        <Select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">Semua Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="cancelled">Cancelled</option>
        </Select>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="pb-3 pr-4 font-medium">Order</th>
              <th className="pb-3 pr-4 font-medium">Produk</th>
              <th className="pb-3 pr-4 font-medium">Pelanggan</th>
              <th className="pb-3 pr-4 font-medium">Tanggal</th>
              <th className="pb-3 pr-4 font-medium">Nominal</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id} className="border-t border-line">
                <td className="py-3 pr-4 font-medium text-ink">{o.id}</td>
                <td className="py-3 pr-4 text-muted">{o.product}</td>
                <td className="py-3 pr-4 text-ink">{o.customer}</td>
                <td className="py-3 pr-4 text-muted">{o.date}</td>
                <td className="py-3 pr-4 text-ink">{formatRupiah(o.amount)}</td>
                <td className="py-3">
                  <Badge tone={statusTone[o.status]}>{o.status}</Badge>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sm text-muted">
                  Tidak ada order yang cocok
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
