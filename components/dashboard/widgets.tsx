import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type StatTone = 'emerald' | 'amber' | 'red' | 'blue' | 'violet';

interface StatCardProps {
  title: string;
  value: string;
  delta?: string;
  icon: LucideIcon;
  tone?: StatTone;
}

const toneClasses: Record<StatTone, string> = {
  emerald: 'bg-emerald-500/10 text-emerald-400',
  amber: 'bg-warning/10 text-warning',
  red: 'bg-danger/10 text-danger',
  blue: 'bg-info/10 text-info',
  violet: 'bg-violet/10 text-violet',
};

export function StatCard({
  title,
  value,
  delta,
  icon: Icon,
  tone = 'emerald',
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{title}</p>
        <div className={cn('rounded-xl p-2', toneClasses[tone])}>
          <Icon size={18} />
        </div>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-ink">
        {value}
      </p>
      {delta && <p className="mt-1 text-xs text-muted">{delta}</p>}
    </div>
  );
}

interface PanelProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Panel({
  title,
  subtitle,
  actions,
  children,
  className,
}: PanelProps) {
  return (
    <section
      className={cn(
        'rounded-2xl border border-line bg-surface p-5',
        className
      )}
    >
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-ink">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-sm text-muted">{subtitle}</p>
          )}
        </div>
        {actions}
      </header>
      {children}
    </section>
  );
}
