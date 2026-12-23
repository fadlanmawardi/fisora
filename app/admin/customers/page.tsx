'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui';
import { customers } from '@/lib/data';
import { formatRupiah } from '@/lib/utils';

export default function CustomersPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q === '') return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="relative max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari pelanggan..."
          className="pl-9"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <div key={c.id} className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-base font-semibold text-ink">{c.name}</p>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-400">
                Aktif
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">{c.email}</p>
            <p className="text-sm text-muted">{c.company}</p>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm">
              <span className="text-muted">{c.orders} order</span>
              <span className="font-semibold text-ink">{formatRupiah(c.totalSpent)}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted">Tidak ada pelanggan yang cocok.</p>
        )}
      </div>
    </div>
  );
}
