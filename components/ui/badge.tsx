import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type Tone = 'emerald' | 'amber' | 'red' | 'blue' | 'gray' | 'violet';

const toneClasses: Record<Tone, string> = {
  emerald: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  amber: 'bg-warning/10 text-warning border border-warning/20',
  red: 'bg-danger/10 text-danger border border-danger/20',
  blue: 'bg-info/10 text-info border border-info/20',
  gray: 'bg-surface2 text-muted border border-line',
  violet: 'bg-violet/10 text-violet border border-violet/20',
};

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

export function Badge({
  tone = 'gray',
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border',
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
