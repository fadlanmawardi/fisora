import type { Metadata } from 'next';
import './globals.css';
import { Inter, Sora } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const display = Sora({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'FISORA — Keuangan Pribadi & Manajemen Bisnis',
  description:
    'Platform keuangan pribadi dan manajemen bisnis dengan analitik, AI assistant, dan manajemen produk.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${display.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
