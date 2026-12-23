import type { ReactNode } from 'react';
import AppShell from '@/components/layout/AppShell';
import { superAdminNav } from '@/lib/nav';

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  return <AppShell nav={superAdminNav}>{children}</AppShell>;
}
