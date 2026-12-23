'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Fitur', href: '#fitur' },
  { label: 'Keuangan Pribadi', href: '#keuangan' },
  { label: 'Manajemen Bisnis', href: '#bisnis' },
  { label: 'AI Assistant', href: '#ai' },
  { label: 'Keunggulan', href: '#keunggulan' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-[#0b1210]/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-base font-bold text-[#0b1210]">
            F
          </div>
          <span className="text-lg font-semibold tracking-tight">FISORA</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/dashboard" className="text-sm text-muted transition-colors hover:text-ink">
            Masuk
          </Link>
          <Link
            href="/dashboard"
            className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-[#0b1210] transition-colors hover:bg-emerald-400"
          >
            Buka Dashboard
          </Link>
        </div>
        <button
          className="rounded-lg p-2 text-muted hover:bg-surface2 hover:text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-line bg-surface px-6 py-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-sm text-muted hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
