'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button, Input, Modal, Progress } from '@/components/ui';
import { usePersistentState } from '@/lib/hooks';
import { formatRupiah } from '@/lib/utils';
import { budgets as initialBudgets } from '@/lib/data';
import type { Budget } from '@/lib/types';

export default function BudgetPage() {
  const [items, setItems] = usePersistentState<Budget[]>('fisora.budgets', initialBudgets);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [limit, setLimit] = useState('');
  const [error, setError] = useState('');

  function openAdd() {
    setError('');
    setOpen(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Number(limit);
    if (!name.trim()) {
      setError('Nama anggaran wajib diisi.');
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Limit harus berupa angka positif.');
      return;
    }
    setItems([
      ...items,
      { id: `b${Date.now()}`, name: name.trim(), limit: parsed, used: 0 },
    ]);
    setOpen(false);
    setName('');
    setLimit('');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">Anggaran bulanan aktif</p>
        <Button onClick={openAdd}>
          <Plus size={16} /> Tambah Anggaran
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((budget) => {
          const pct = Math.min(100, Math.round((budget.used / budget.limit) * 100));
          return (
            <div key={budget.id} className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between">
                <p className="text-base font-semibold text-ink">{budget.name}</p>
                <span className="text-sm text-muted">{pct}%</span>
              </div>
              <Progress value={budget.used} max={budget.limit} className="mt-2" />
              <p className="mt-2 text-sm text-muted">
                {formatRupiah(budget.used)} / {formatRupiah(budget.limit)}
              </p>
            </div>
          );
        })}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Tambah Anggaran"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Batal
            </Button>
            <Button type="submit" form="budget-form">
              Simpan
            </Button>
          </>
        }
      >
        <form id="budget-form" onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-sm text-danger">{error}</p>}
          <div>
            <label className="mb-1 block text-sm text-muted">Nama Anggaran</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Misal: Hiburan" />
          </div>
          <div>
            <label className="mb-1 block text-sm text-muted">Limit (Rp)</label>
            <Input
              type="number"
              min={1}
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              placeholder="1000000000"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
