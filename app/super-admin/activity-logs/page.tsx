'use client';

import { useMemo, useState } from 'react';
import { Badge, Select } from '@/components/ui';
import { activities } from '@/lib/data';

const categories = ['User', 'Product', 'Order', 'Payment', 'System'];

export default function ActivityLogsPage() {
  const [cat, setCat] = useState('all');

  const filtered = useMemo(
    () => activities.filter((a) => cat === 'all' || a.category === cat),
    [cat]
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
      </div>
      <div className="space-y-2">
        {filtered.map((a) => (
          <div
            key={a.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4"
          >
            <div>
              <p className="text-sm font-medium text-ink">{a.action}</p>
              <p className="text-xs text-muted">
                {a.actor} → {a.target}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge tone="gray">{a.category}</Badge>
              <span className="text-xs text-muted">{a.time}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted">Tidak ada aktivitas.</p>
        )}
      </div>
    </div>
  );
}
