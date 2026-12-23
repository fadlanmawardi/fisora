import type { ReactNode } from 'react';
import AppShell from '@/components/layout/AppShell';
import { userNav } from '@/lib/nav';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <AppShell nav={userNav}>{children}</AppShell>;
}
