'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Bell, Menu, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/lib/types';

interface AppShellProps {
  nav: NavItem[];
  children: React.ReactNode;
}

function isActive(pathname: string, href: string): boolean {
  const base = href.split('?')[0];
  if (pathname === base) return true;
  if (base === '/ai') return pathname === '/ai';
  return pathname.startsWith(base + '/');
}

export default function AppShell({ nav, children }: AppShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  const activeItem =
    nav.find((item) => isActive(pathname, item.href)) ?? nav[0];

  const searchResults = nav.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="min-h-screen bg-charcoal text-ink">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 border-r border-line bg-surface',
          mobileOpen ? 'flex translate-x-0' : 'hidden md:flex'
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b border-line px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-base font-bold text-[#0b1210]">
            F
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">FISORA</p>
            <p className="text-[11px] text-muted">Finance Suite</p>
          </div>
          <button
            className="rounded-lg p-2 text-muted transition-colors hover:bg-surface2 hover:text-ink md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="no-scrollbar flex-1 overflow-y-auto px-3 py-4">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-surface2 text-ink'
                    : 'text-muted hover:bg-surface2 hover:text-ink'
                )}
              >
                {Icon && <Icon size={18} />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-line p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-semibold text-emerald-400">
              AR
            </div>
            <div>
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-muted">Administrator</p>
            </div>
          </div>
        </div>
      </aside>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className={cn('md:pl-64', mobileOpen && 'pl-0')}>
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-[#0b1210]/80 px-6 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-muted transition-colors hover:bg-surface2 hover:text-ink md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-base font-semibold">{activeItem?.label ?? 'FISORA'}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari menu..."
                className="w-56 max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-surface2 py-2 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-emerald-500/60 focus:outline-none"
              />
              {query && (
                <div className="absolute right-0 z-50 mt-1 w-56 overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
                  {searchResults.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setQuery('')}
                      className="block px-4 py-2 text-sm text-muted hover:bg-surface2 hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {searchResults.length === 0 && (
                    <p className="px-4 py-2 text-sm text-muted">Tidak ada hasil</p>
                  )}
                </div>
              )}
            </div>
            <button className="relative rounded-xl border border-line bg-surface p-2 text-muted transition-colors hover:text-ink">
              <Bell size={18} />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-emerald-500" />
            </button>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
