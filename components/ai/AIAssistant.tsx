'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, Menu, Plus, SendHorizonal } from 'lucide-react';
import { cn, uid } from '@/lib/utils';
import { usePersistentState } from '@/lib/hooks';
import type { ChatConversation, ChatMessage, Role } from '@/lib/types';

const ROLE_INFO: Record<Role, { title: string; description: string }> = {
  user: {
    title: 'Personal Finance Assistant',
    description:
      'Membantu Anda menganalisis saldo, pendapatan, pengeluaran, budget, dan tabungan keuangan pribadi.',
  },
  admin: {
    title: 'Sales Assistant',
    description:
      'Membantu Anda menganalisis penjualan, produk, inventori, dan data order bisnis.',
  },
  super: {
    title: 'Platform Assistant',
    description:
      'Membantu Anda menganalisis pengguna, admin, aktivitas, dan metrik platform FISORA.',
  },
};

const SUGGESTIONS: Record<Role, string[]> = {
  user: [
    'Jelaskan dana saya hari ini',
    'Rekapkan pengeluaran bulan ini',
    'Lihat target tabungan saya',
  ],
  admin: [
    'Rekap penjualan bulan ini',
    'Produk terlaris apa saja?',
    'Lihat stok inventori',
  ],
  super: [
    'Berapa total pengguna platform?',
    'Ringkasan aktivitas platform',
    'Pertumbuhan pengguna bulanan',
  ],
};

function nowTime(): string {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createInitialConversations(): ChatConversation[] {
  return [{ id: 'c1', title: 'Percakapan Utama', messages: [] }];
}

function getMockReply(role: Role, prompt: string): string {
  const p = prompt.toLowerCase();
  if (p.includes('halo') || p.includes('hai') || p.includes('selamat')) {
    return 'Halo! Saya FISORA AI, siap membantu Anda. Tanya apa saja tentang keuangan pribadi, penjualan, atau platform.';
  }
  if (p.includes('terima kasih')) {
    return 'Sama-sama! Ada lagi yang bisa saya bantu?';
  }
  if (
    role === 'admin' &&
    (p.includes('jual') ||
      p.includes('sales') ||
      p.includes('produk') ||
      p.includes('order') ||
      p.includes('inventori') ||
      p.includes('stok'))
  ) {
    return 'Total revenue dari order selesai adalah sekitar Rp 4,42 M. Produk terlaris: Aplikasi Kasir Pro (42 unit terjual), POS Tablet (15), dan Kasir Offline Kit (12).';
  }
  if (
    role === 'super' &&
    (p.includes('user') ||
      p.includes('pengguna') ||
      p.includes('admin') ||
      p.includes('aktivitas') ||
      p.includes('platform'))
  ) {
    return 'Ada total 6 pengguna dan 4 admin. 5 pengguna aktif dan 1 tidak aktif. Pertumbuhan pengguna baru per bulan: 320, 410, 520, 610, 740, dan 860.';
  }
  if (p.includes('balance') || p.includes('dana') || p.includes('total')) {
    return 'Berdasarkan data simulasi, total balance Anda saat ini adalah Rp 84,5 M. Total pendapatan Rp 63,4 M dan total pengeluaran Rp 29,1 M.';
  }
  if (p.includes('pengeluaran') || p.includes('expense')) {
    return 'Pengeluaran terbesar ada di kategori Makanan (Rp 1,24 M), diikuti Tagihan (Rp 950 jt) dan Lainnya (Rp 720 jt). Anda dapat melihat detailnya di halaman Reports.';
  }
  if (p.includes('pendapatan') || p.includes('income')) {
    return 'Total pendapatan bulan ini adalah Rp 63,4 M, naik 8,2% dari bulan sebelumnya. Grafik detail tersedia di halaman Reports.';
  }
  if (p.includes('budget')) {
    return 'Ada 4 anggaran aktif: Operasional (Rp 3,85 M dari Rp 5 M), Pendidikan (Rp 1,45 M dari Rp 2 M), Liburan (Rp 8,2 M dari Rp 15 M), dan Kesehatan (Rp 640 jt dari Rp 1 M).';
  }
  if (p.includes('tabung') || p.includes('goal') || p.includes('target')) {
    return 'Target tabungan Anda saat ini: Liburan ke Jepang Rp 8,2 M dari Rp 15 M, DP Motor Rp 4,5 M dari Rp 6 M, Tabungan Pendidikan Rp 6,1 M dari Rp 10 M, dan Investasi Rp 9,9 M dari Rp 25 M.';
  }
  if (role === 'admin') {
    return 'Sebagai Sales Assistant, saya dapat membantu analisis penjualan, produk, inventori, dan order. Coba tanyakan tentang produk terlaris atau stok.';
  }
  if (role === 'super') {
    return 'Sebagai Platform Assistant, saya dapat membantu analisis pengguna, admin, aktivitas, dan metrik platform. Coba tanyakan tentang total pengguna atau aktivitas terbaru.';
  }
  return 'Saya memahami pertanyaannya. Berikut ringkasan singkat: total balance Rp 84,5 M, total pendapatan Rp 63,4 M, dan total pengeluaran Rp 29,1 M. Buka halaman Dashboard untuk detail lengkap.';
}

interface AIAssistantProps {
  role: Role;
}

export function AIAssistant({ role }: AIAssistantProps) {
  const [conversations, setConversations] = usePersistentState<ChatConversation[]>(
    `fisora.chat.${role}`,
    createInitialConversations()
  );
  const [activeId, setActiveId] = useState<string>(conversations[0]?.id ?? '');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const active = conversations.find((c) => c.id === activeId) ?? conversations[0];

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [active?.messages.length, isTyping]);

  function createNewConversation() {
    const conv: ChatConversation = {
      id: uid(),
      title: `Percakapan ${conversations.length + 1}`,
      messages: [],
    };
    setConversations([...conversations, conv]);
    setActiveId(conv.id);
  }

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (trimmed === '' || isTyping) return;
    const userMsg: ChatMessage = {
      id: uid(),
      role: 'user',
      text: trimmed,
      time: nowTime(),
    };
    if (!active) return;
    setConversations(
      conversations.map((c) =>
        c.id === active.id ? { ...c, messages: [...c.messages, userMsg] } : c
      )
    );
    setInput('');
    setIsTyping(true);
    const convId = active.id;
    setTimeout(() => {
      const reply: ChatMessage = {
        id: uid(),
        role: 'assistant',
        text: getMockReply(role, trimmed),
        time: nowTime(),
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId ? { ...c, messages: [...c.messages, reply] } : c
        )
      );
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  const isWelcome = !active || active.messages.length === 0;

  return (
    <div className="flex h-screen bg-charcoal text-ink">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-72 border-r border-line bg-surface md:static',
          sidebarOpen ? 'flex translate-x-0' : 'hidden md:flex'
        )}
      >
        <div className="flex h-16 items-center gap-2.5 border-b border-line px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-base font-bold text-[#0b1210]">
            F
          </div>
          <div>
            <p className="text-sm font-semibold">FISORA</p>
            <p className="text-[11px] text-muted">AI Assistant</p>
          </div>
        </div>
        <div className="p-4">
          <button
            onClick={createNewConversation}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface2 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[#1c2a24]"
          >
            <Plus size={16} /> New Chat
          </button>
        </div>
        <nav className="no-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                c.id === active?.id
                  ? 'bg-surface2 text-ink'
                  : 'text-muted hover:bg-surface2 hover:text-ink'
              }`}
            >
              {c.title}
            </button>
          ))}
        </nav>
        <div className="border-t border-line p-4">
          <p className="text-xs text-muted">{ROLE_INFO[role].title}</p>
        </div>
      </aside>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-line px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-muted transition-colors hover:bg-surface2 hover:text-ink md:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-base font-semibold">FISORA AI</h1>
              <p className="text-xs text-muted">{ROLE_INFO[role].description}</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
            {role === 'user' ? 'User' : role === 'admin' ? 'Admin' : 'Super Admin'}
          </span>
        </header>

        <div ref={scrollRef} className="chat-scroll flex-1 overflow-y-auto px-4 py-6 md:px-6">
          {isWelcome ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <Bot size={32} />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-ink">
                Selamat datang di FISORA AI
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted">
                Saya adalah {ROLE_INFO[role].title}. Tulis pertanyaan Anda atau pilih
                dari saran di bawah.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {SUGGESTIONS[role].map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-4">
              {active.messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                      m.role === 'user'
                        ? 'rounded-br-sm bg-emerald-500/15 border border-emerald-500/30 text-ink'
                        : 'rounded-bl-sm bg-surface2 border border-line text-ink'
                    }`}
                  >
                    <p>{m.text}</p>
                    <p
                      className={`mt-1 text-[11px] ${
                        m.role === 'user' ? 'text-emerald-400/70' : 'text-muted'
                      }`}
                    >
                      {m.time}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-line bg-surface2 px-4 py-3">
                    <span className="h-2 w-2 rounded-full bg-muted blink-dot" />
                    <span className="h-2 w-2 rounded-full bg-muted blink-dot [animation-delay:0.2s]" />
                    <span className="h-2 w-2 rounded-full bg-muted blink-dot [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-line px-4 py-4 md:px-6">
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-3xl items-end gap-2"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="Tanya apa saja..."
              className="max-h-32 flex-1 resize-none rounded-xl border border-line bg-surface2 px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-emerald-500/60 focus:outline-none"
            />
            <button
              type="submit"
              disabled={input.trim() === '' || isTyping}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-[#0b1210] transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send"
            >
              <SendHorizonal size={18} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
