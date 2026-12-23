'use client';

import { useState } from 'react';
import { Button, Input, Select } from '@/components/ui';

export default function SettingsPage() {
  const [name, setName] = useState('Alya Rahman');
  const [email, setEmail] = useState('ayla@fisora.io');
  const [role, setRole] = useState('Admin');
  const [notifFinance, setNotifFinance] = useState(true);
  const [notifMarketing, setNotifMarketing] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-base font-semibold text-ink">Profil</h2>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-sm text-muted">Nama</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-sm text-muted">Email</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-sm text-muted">Peran</label>
            <Select value={role} onChange={(e) => setRole(e.target.value)}>
              <option>Admin</option>
              <option>User</option>
            </Select>
          </div>
          <Button type="submit">Simpan Perubahan</Button>
          {saved && <p className="text-sm text-emerald-400">Pengaturan berhasil disimpan.</p>}
        </form>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-base font-semibold text-ink">Notifikasi</h2>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <label className="flex items-center justify-between text-sm text-ink">
            Notifikasi Keuangan
            <input
              type="checkbox"
              checked={notifFinance}
              onChange={(e) => setNotifFinance(e.target.checked)}
              className="h-4 w-4 accent-emerald-500"
            />
          </label>
          <label className="flex items-center justify-between text-sm text-ink">
            Notifikasi Marketing
            <input
              type="checkbox"
              checked={notifMarketing}
              onChange={(e) => setNotifMarketing(e.target.checked)}
              className="h-4 w-4 accent-emerald-500"
            />
          </label>
          <Button type="submit">Simpan</Button>
        </form>
      </div>
    </div>
  );
}
