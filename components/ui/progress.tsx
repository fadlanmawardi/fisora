import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number;
  max: number;
  className?: string;
  color?: string;
}

export function Progress({ value, max, className, color }: ProgressProps) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div
      className={cn('h-2 w-full overflow-hidden rounded-full bg-surface2', className)}
    >
      <div
        className={cn(
          'h-full rounded-full transition-all duration-500',
          color ?? 'bg-emerald-500'
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
