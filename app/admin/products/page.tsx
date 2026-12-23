'use client';

import { useMemo, useState } from 'react';
import {
  Eye,
  Pencil,
  Plus,
  Repeat,
  Search,
  Trash2,
} from 'lucide-react';
import { Badge, Button, Input, Modal, Select } from '@/components/ui';
import { usePersistentState } from '@/lib/hooks';
import { products as initialProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { formatRupiah } from '@/lib/utils';

const categories = ['Software', 'Hardware', 'Layanan'];

type ProductStatus = Product['status'];

interface ProductFormValues {
  id?: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  status: ProductStatus;
}

function ProductForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Product;
  onSubmit: (values: ProductFormValues) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [category, setCategory] = useState(initial?.category ?? categories[0]);
  const [price, setPrice] = useState(initial ? String(initial.price) : '');
  const [cost, setCost] = useState(initial ? String(initial.cost) : '');
  const [stock, setStock] = useState(initial ? String(initial.stock) : '0');
  const [status, setStatus] = useState<ProductStatus>(
    initial?.status ?? 'belum-terjual'
  );
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const p = Number(price);
    const c = Number(cost);
    const s = Number(stock);
    if (!name.trim()) {
      setError('Nama produk wajib diisi.');
      return;
    }
    if (!Number.isFinite(p) || p <= 0) {
      setError('Harga harus berupa angka positif.');
      return;
    }
    if (!Number.isFinite(c) || c < 0) {
      setError('Biaya tidak valid.');
      return;
    }
    if (!Number.isInteger(s) || s < 0) {
      setError('Stok harus berupa angka bulat >= 0.');
      return;
    }
    onSubmit({
      id: initial?.id,
      name: name.trim(),
      category,
      price: p,
      cost: c,
      stock: s,
      status,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-sm text-danger">{error}</p>}
      <div>
        <label className="mb-1 block text-sm text-muted">Nama Produk</label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama produk"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-muted">Kategori</label>
          <Select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </div>
        <div>
          <label className="mb-1 block text-sm text-muted">Status</label>
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProductStatus)}
          >
            <option value="terjual">Terjual</option>
            <option value="belum-terjual">Belum Terjual</option>
          </Select>
        </div>
        <div>
          <label className="mb-1 block text-sm text-muted">Harga (Rp)</label>
          <Input
            type="number"
            min={0}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="100000000"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-muted">Biaya (Rp)</label>
          <Input
            type="number"
            min={0}
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            placeholder="50000000"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-muted">Stok</label>
          <Input
            type="number"
            min={0}
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="0"
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit">Simpan</Button>
      </div>
    </form>
  );
}

export default function ProductsPage() {
  const [items, setItems] = usePersistentState<Product[]>(
    'fisora.products',
    initialProducts
  );
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [viewing, setViewing] = useState<Product | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(items.map((p) => p.category))),
    [items]
  );

  const filtered = items.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q);
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesQuery && matchesCategory && matchesStatus;
  });

  function handleSave(values: ProductFormValues) {
    if (values.id) {
      setItems(
        items.map((p) =>
          p.id === values.id
            ? {
                ...p,
                name: values.name,
                category: values.category,
                price: values.price,
                cost: values.cost,
                stock: values.stock,
                status: values.status,
              }
            : p
        )
      );
    } else {
      setItems([
        ...items,
        {
          id: `p${Date.now()}`,
          name: values.name,
          category: values.category,
          price: values.price,
          cost: values.cost,
          stock: values.stock,
          sold: 0,
          status: values.status,
        },
      ]);
    }
    setFormOpen(false);
    setEditing(null);
  }

  function toggleStatus(p: Product) {
    setItems(
      items.map((x) =>
        x.id === p.id
          ? {
              ...x,
              status: x.status === 'terjual' ? 'belum-terjual' : 'terjual',
            }
          : x
      )
    );
  }

  function confirmDelete() {
    if (deleting) {
      setItems(items.filter((x) => x.id !== deleting.id));
      setDeleting(null);
    }
  }

  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(p: Product) {
    setEditing(p);
    setFormOpen(true);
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
            placeholder="Cari produk..."
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="all">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">Semua Status</option>
          <option value="terjual">Terjual</option>
          <option value="belum-terjual">Belum Terjual</option>
        </Select>
        <Button onClick={openAdd}>
          <Plus size={16} /> Tambah Produk
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="pb-3 pr-4 font-medium">Produk</th>
              <th className="pb-3 pr-4 font-medium">Kategori</th>
              <th className="pb-3 pr-4 font-medium">Harga</th>
              <th className="pb-3 pr-4 font-medium">Biaya</th>
              <th className="pb-3 pr-4 font-medium">Stok</th>
              <th className="pb-3 pr-4 font-medium">Terjual</th>
              <th className="pb-3 pr-4 font-medium">Status</th>
              <th className="pb-3 text-right font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="py-3 pr-4">
                  <p className="font-medium text-ink">{p.name}</p>
                  <p className="text-xs text-muted">{p.id}</p>
                </td>
                <td className="py-3 pr-4 text-muted">{p.category}</td>
                <td className="py-3 pr-4 text-ink">{formatRupiah(p.price)}</td>
                <td className="py-3 pr-4 text-ink">{formatRupiah(p.cost)}</td>
                <td className="py-3 pr-4 text-ink">{p.stock}</td>
                <td className="py-3 pr-4 text-ink">{p.sold}</td>
                <td className="py-3 pr-4">
                  <Badge tone={p.status === 'terjual' ? 'emerald' : 'amber'}>
                    {p.status === 'terjual' ? 'Terjual' : 'Belum Terjual'}
                  </Badge>
                </td>
                <td className="py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => openEdit(p)}
                      className="rounded-lg p-2 text-muted transition-colors hover:bg-surface2 hover:text-ink"
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => toggleStatus(p)}
                      className="rounded-lg p-2 text-muted transition-colors hover:bg-surface2 hover:text-ink"
                      title="Toggle status"
                    >
                      <Repeat size={15} />
                    </button>
                    <button
                      onClick={() => setViewing(p)}
                      className="rounded-lg p-2 text-muted transition-colors hover:bg-surface2 hover:text-ink"
                      title="Detail"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      onClick={() => setDeleting(p)}
                      className="rounded-lg p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                      title="Hapus"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-8 text-center text-sm text-muted">
                  Tidak ada produk yang cocok
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        title={editing ? 'Edit Produk' : 'Tambah Produk'}
      >
        <ProductForm
          initial={editing ?? undefined}
          onSubmit={handleSave}
          onCancel={() => {
            setFormOpen(false);
            setEditing(null);
          }}
        />
      </Modal>

      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Hapus Produk"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Batal
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Hapus
            </Button>
          </>
        }
      >
        <p className="text-sm text-muted">
          Apakah Anda yakin ingin menghapus produk{' '}
          <span className="font-medium text-ink">{deleting?.name}</span>?
        </p>
      </Modal>

      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title="Detail Produk"
      >
        {viewing && (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Nama</span>
              <span className="font-medium text-ink">{viewing.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">ID</span>
              <span className="font-medium text-ink">{viewing.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Kategori</span>
              <span className="font-medium text-ink">{viewing.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Harga</span>
              <span className="font-medium text-ink">{formatRupiah(viewing.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Biaya</span>
              <span className="font-medium text-ink">{formatRupiah(viewing.cost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Stok</span>
              <span className="font-medium text-ink">{viewing.stock}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Terjual</span>
              <span className="font-medium text-ink">{viewing.sold}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Status</span>
              <Badge tone={viewing.status === 'terjual' ? 'emerald' : 'amber'}>
                {viewing.status === 'terjual' ? 'Terjual' : 'Belum Terjual'}
              </Badge>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
