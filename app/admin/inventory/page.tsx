'use client';

import { Boxes, Package, PackageX } from 'lucide-react';
import { StatCard } from '@/components/dashboard/widgets';
import { Badge } from '@/components/ui';
import { products } from '@/lib/data';

export default function InventoryPage() {
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStock = products.filter((p) => p.stock < 5).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total SKUs"
          value={String(products.length)}
          delta="produk aktif"
          icon={Package}
        />
        <StatCard
          title="Total Stock"
          value={String(totalStock)}
          delta="unit tersedia"
          icon={Boxes}
        />
        <StatCard
          title="Low Stock"
          value={String(lowStock)}
          delta="produk dengan stok < 5"
          icon={PackageX}
          tone="amber"
        />
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="pb-3 pr-4 font-medium">Produk</th>
              <th className="pb-3 pr-4 font-medium">Kategori</th>
              <th className="pb-3 pr-4 font-medium">Stok</th>
              <th className="pb-3 pr-4 font-medium">Terjual</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="py-3 pr-4 font-medium text-ink">{p.name}</td>
                <td className="py-3 pr-4 text-muted">{p.category}</td>
                <td className="py-3 pr-4 text-ink">{p.stock}</td>
                <td className="py-3 pr-4 text-ink">{p.sold}</td>
                <td className="py-3">
                  <Badge tone={p.status === 'terjual' ? 'emerald' : 'amber'}>
                    {p.status === 'terjual' ? 'Terjual' : 'Belum Terjual'}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
