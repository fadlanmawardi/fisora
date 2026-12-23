'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Badge, Input, Select } from '@/components/ui';
import { usePersistentState } from '@/lib/hooks';
import { users as initialUsers } from '@/lib/data';
import type { UserAccount } from '@/lib/types';

export default function UsersPage() {
  const [items, setItems] = usePersistentState<UserAccount[]>(
    'fisora.users',
    initialUsers
  );
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((u) => {
      const matchesQuery =
        q === '' || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchesStatus = status === 'all' || u.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [items, query, status]);

  function toggleStatus(u: UserAccount) {
    setItems(
      items.map((x) =>
        x.id === u.id
          ? { ...x, status: x.status === 'active' ? 'inactive' : 'active' }
          : x
      )
    );
  }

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
            placeholder="Cari pengguna..."
            className="pl-9"
          />
        </div>
        <Select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">Semua Status</option>
          <option value="active">Aktif</option>
          <option value="inactive">Tidak Aktif</option>
        </Select>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="pb-3 pr-4 font-medium">Nama</th>
              <th className="pb-3 pr-4 font-medium">Email</th>
              <th className="pb-3 pr-4 font-medium">Peran</th>
              <th className="pb-3 pr-4 font-medium">Bergabung</th>
              <th className="pb-3 pr-4 font-medium">Terakhir Aktif</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 text-right font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-t border-line">
                <td className="py-3 pr-4 font-medium text-ink">{u.name}</td>
                <td className="py-3 pr-4 text-muted">{u.email}</td>
                <td className="py-3 pr-4 text-muted">{u.role}</td>
                <td className="py-3 pr-4 text-muted">{u.joinedAt}</td>
                <td className="py-3 pr-4 text-muted">{u.lastActive}</td>
                <td className="py-3">
                  <Badge tone={u.status === 'active' ? 'emerald' : 'gray'}>
                    {u.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                  </Badge>
                </td>
                <td className="py-3 text-right">
                  <button
                    onClick={() => toggleStatus(u)}
                    className="rounded-lg border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:text-ink"
                  >
                    Toggle Status
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-sm text-muted">
                  Tidak ada pengguna yang cocok
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
