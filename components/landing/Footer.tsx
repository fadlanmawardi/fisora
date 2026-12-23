import { Github, Linkedin, Twitter } from 'lucide-react';

const columns = [
  {
    title: 'Product',
    links: ['Keuangan Pribadi', 'Manajemen Bisnis', 'AI Assistant', 'Laporan', 'Harga'],
  },
  {
    title: 'Company',
    links: ['Tentang FISORA', 'Karir', 'Kontak', 'Blog'],
  },
  {
    title: 'Resources',
    links: ['Dokumentasi', 'API', 'Status', 'Kontribusi'],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50 py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-base font-bold text-[#0b1210]">
                F
              </div>
              <span className="text-lg font-semibold">FISORA</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Platform keuangan pribadi dan manajemen bisnis dengan AI assistant, dark premium.
            </p>
            <div className="mt-4 flex gap-2">
              <a href="#" className="rounded-lg border border-line p-2 text-muted transition-colors hover:text-ink">
                <Twitter size={16} />
              </a>
              <a href="#" className="rounded-lg border border-line p-2 text-muted transition-colors hover:text-ink">
                <Github size={16} />
              </a>
              <a href="#" className="rounded-lg border border-line p-2 text-muted transition-colors hover:text-ink">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-ink">{col.title}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted transition-colors hover:text-ink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p>© 2026 FISORA. All rights reserved.</p>
          <p>DESIGNED WITH PREMIUM DARK FINTECH AESTHETIC</p>
        </div>
      </div>
    </footer>
  );
}
