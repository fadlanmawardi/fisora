import type { ReactNode } from 'react';
import AppShell from '@/components/layout/AppShell';
import { adminNav } from '@/lib/nav';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AppShell nav={adminNav}>{children}</AppShell>;
}
