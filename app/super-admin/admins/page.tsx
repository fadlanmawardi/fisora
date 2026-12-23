import { admins } from '@/lib/data';
import { Badge } from '@/components/ui';

export default function AdminsPage() {
  return (
    <div className="space-y-4">
      {admins.map((a) => (
        <div
          key={a.id}
          className="flex items-center justify-between rounded-2xl border border-line bg-surface p-5"
        >
          <div>
            <p className="text-base font-semibold text-ink">{a.name}</p>
            <p className="text-sm text-muted">{a.email}</p>
          </div>
          <Badge tone={a.scope === 'super' ? 'violet' : 'blue'}>
            {a.scope === 'super' ? 'Super Admin' : 'Admin'}
          </Badge>
        </div>
      ))}
    </div>
  );
}
