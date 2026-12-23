import { cn } from '@/lib/utils';
import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, type, ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        'w-full rounded-xl border border-line bg-surface2 px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-emerald-500/60 focus:outline-none transition-colors',
        className
      )}
      {...props}
    />
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        'w-full rounded-xl border border-line bg-surface2 px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-emerald-500/60 focus:outline-none transition-colors resize-none',
        className
      )}
      {...props}
    />
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

export function Select({
  className,
  children,
  ...props
}: SelectProps) {
  return (
    <select
      className={cn(
        'w-full appearance-none rounded-xl border border-line bg-surface2 px-3 py-2 text-sm text-ink focus:border-emerald-500/60 focus:outline-none',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
