'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button, Input, Modal, Progress } from '@/components/ui';
import { usePersistentState } from '@/lib/hooks';
import { formatRupiah } from '@/lib/utils';
import { savingsGoals as initialGoals } from '@/lib/data';
import type { SavingsGoal } from '@/lib/types';

export default function SavingsPage() {
  const [items, setItems] = usePersistentState<SavingsGoal[]>(
    'fisora.goals',
    initialGoals
  );
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');
  const [error, setError] = useState('');

  function openAdd() {
    setError('');
    setOpen(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Number(target);
    if (!title.trim()) {
      setError('Nama tujuan wajib diisi.');
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Target harus berupa angka positif.');
      return;
    }
    setItems([
      ...items,
      { id: `g${Date.now()}`, title: title.trim(), target: parsed, current: 0 },
    ]);
    setOpen(false);
    setTitle('');
    setTarget('');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">Target tabungan Anda</p>
        <Button onClick={openAdd}>
          <Plus size={16} /> Tambah Tujuan
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((goal) => {
          const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
          return (
            <div key={goal.id} className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-base font-semibold text-ink">{goal.title}</p>
              <Progress value={goal.current} max={goal.target} className="mt-2" />
              <p className="mt-2 text-sm text-muted">
                {formatRupiah(goal.current)} / {formatRupiah(goal.target)}
              </p>
              <p className="text-xs text-muted">{pct}% dari target</p>
            </div>
          );
        })}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Tambah Tujuan Tabungan"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Batal
            </Button>
            <Button type="submit" form="goal-form">
              Simpan
            </Button>
          </>
        }
      >
        <form id="goal-form" onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-sm text-danger">{error}</p>}
          <div>
            <label className="mb-1 block text-sm text-muted">Nama Tujuan</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Misal: Liburan" />
          </div>
          <div>
            <label className="mb-1 block text-sm text-muted">Target (Rp)</label>
            <Input
              type="number"
              min={1}
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="10000000000"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
