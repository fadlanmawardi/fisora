'use client';

import {
  Activity,
  BarChart3,
  Boxes,
  Calendar,
  LayoutDashboard,
  Package,
  PiggyBank,
  Receipt,
  Settings,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import type { NavItem } from './types';

export const userNav: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Transactions', href: '/dashboard/transactions', icon: Receipt },
  { label: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
  { label: 'Budget', href: '/dashboard/budget', icon: Wallet },
  { label: 'Savings', href: '/dashboard/savings', icon: PiggyBank },
  { label: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
  { label: 'AI Assistant', href: '/ai?role=user', icon: Sparkles },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export const adminNav: NavItem[] = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Sales', href: '/admin/sales', icon: TrendingUp },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Inventory', href: '/admin/inventory', icon: Boxes },
  { label: 'Reports', href: '/admin/reports', icon: BarChart3 },
  { label: 'AI Assistant', href: '/ai?role=admin', icon: Sparkles },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export const superAdminNav: NavItem[] = [
  { label: 'Dashboard', href: '/super-admin', icon: LayoutDashboard },
  { label: 'Users', href: '/super-admin/users', icon: Users },
  { label: 'Admins', href: '/super-admin/admins', icon: Settings },
  { label: 'Analytics', href: '/super-admin/analytics', icon: BarChart3 },
  { label: 'Activity Logs', href: '/super-admin/activity-logs', icon: Activity },
  { label: 'AI Monitoring', href: '/super-admin/ai-monitoring', icon: Sparkles },
  { label: 'Settings', href: '/super-admin/settings', icon: Settings },
];

export function getNavForPath(pathname: string): NavItem[] {
  if (pathname.startsWith('/admin')) return adminNav;
  if (pathname.startsWith('/super-admin')) return superAdminNav;
  return userNav;
}
