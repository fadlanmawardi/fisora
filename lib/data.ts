import type {
  ActivityItem,
  AdminAccount,
  Budget,
  Customer,
  Order,
  Product,
  SavingsGoal,
  Transaction,
  UserAccount,
} from './types';

export const transactions: Transaction[] = [
  { id: 't1', date: '2026-12-20', description: 'Gaji PT Contoh', category: 'Gaji', amount: 1250000000, type: 'income' },
  { id: 't2', date: '2026-12-19', description: 'Beli gas LPG', category: 'Tagihan', amount: 15000000, type: 'expense' },
  { id: 't3', date: '2026-12-18', description: 'Gaji PT Contoh', category: 'Gaji', amount: 1250000000, type: 'income' },
  { id: 't4', date: '2026-12-17', description: 'Makan kantor', category: 'Makanan', amount: 8500000, type: 'expense' },
  { id: 't5', date: '2026-12-16', description: 'Gaji PT Contoh', category: 'Gaji', amount: 1250000000, type: 'income' },
  { id: 't6', date: '2026-12-15', description: 'Beli sayur', category: 'Makanan', amount: 6200000, type: 'expense' },
  { id: 't7', date: '2026-12-14', description: 'Transportasi ke kantor', category: 'Transportasi', amount: 3500000, type: 'expense' },
  { id: 't8', date: '2026-12-13', description: 'Gaji PT Contoh', category: 'Gaji', amount: 1250000000, type: 'income' },
  { id: 't9', date: '2026-12-12', description: 'Langganan software', category: 'Tagihan', amount: 2900000, type: 'expense' },
  { id: 't10', date: '2026-12-11', description: 'Hadiah ulang tahun', category: 'Hiburan', amount: 15000000, type: 'expense' },
  { id: 't11', date: '2026-12-10', description: 'Gaji PT Contoh', category: 'Gaji', amount: 1250000000, type: 'income' },
  { id: 't12', date: '2026-12-09', description: 'Pendidikan anak', category: 'Pendidikan', amount: 4200000, type: 'expense' },
  { id: 't13', date: '2026-12-08', description: 'Gaji PT Contoh', category: 'Gaji', amount: 1250000000, type: 'income' },
  { id: 't14', date: '2026-12-07', description: 'Biaya rumah', category: 'Tagihan', amount: 2100000, type: 'expense' },
  { id: 't15', date: '2026-12-06', description: 'Belanja kebutuhan rumah', category: 'Lainnya', amount: 1800000, type: 'expense' },
];

export const products: Product[] = [
  { id: 'p1', name: 'Aplikasi Kasir Pro', category: 'Software', price: 1499000000, cost: 950000000, stock: 0, sold: 42, status: 'terjual' },
  { id: 'p2', name: 'Kasir Offline Kit', category: 'Hardware', price: 450000000, cost: 260000000, stock: 23, sold: 12, status: 'terjual' },
  { id: 'p3', name: 'Rapport AI', category: 'Software', price: 790000000, cost: 400000000, stock: 5, sold: 8, status: 'terjual' },
  { id: 'p4', name: 'POS Tablet', category: 'Hardware', price: 890000000, cost: 620000000, stock: 0, sold: 15, status: 'terjual' },
  { id: 'p5', name: 'Sistem Manajemen Inventor', category: 'Software', price: 1299000000, cost: 750000000, stock: 9, sold: 4, status: 'terjual' },
  { id: 'p6', name: 'Printer Thermal', category: 'Hardware', price: 350000000, cost: 210000000, stock: 14, sold: 6, status: 'terjual' },
  { id: 'p7', name: 'Integrasi API', category: 'Layanan', price: 1999000000, cost: 1200000000, stock: 3, sold: 2, status: 'terjual' },
  { id: 'p8', name: 'Analisis Keuangan', category: 'Software', price: 990000000, cost: 550000000, stock: 0, sold: 0, status: 'belum-terjual' },
];

export const users: UserAccount[] = [
  { id: 'u1', name: 'Alya Rahman', email: 'ayla@fisora.io', role: 'Admin', status: 'active', joinedAt: '2025-02-11', lastActive: '2026-12-22' },
  { id: 'u2', name: 'Budi Santoso', email: 'budi@fisora.io', role: 'Admin', status: 'active', joinedAt: '2025-03-05', lastActive: '2026-12-21' },
  { id: 'u3', name: 'Citra Dewi', email: 'citra@fisora.io', role: 'User', status: 'active', joinedAt: '2025-06-19', lastActive: '2026-12-20' },
  { id: 'u4', name: 'Dodi Pratama', email: 'dodi@fisora.io', role: 'User', status: 'inactive', joinedAt: '2026-01-30', lastActive: '2026-11-02' },
  { id: 'u5', name: 'Eka Putri', email: 'eka@fisora.io', role: 'User', status: 'active', joinedAt: '2026-04-14', lastActive: '2026-12-23' },
  { id: 'u6', name: 'Fajar Nugroho', email: 'fajar@fisora.io', role: 'Super Admin', status: 'active', joinedAt: '2024-11-01', lastActive: '2026-12-23' },
];

export const admins: AdminAccount[] = [
  { id: 'a1', name: 'Sari Wulandari', email: 'sari@fisora.io', scope: 'super', status: 'active' },
  { id: 'a2', name: 'Rizky Aditama', email: 'rizky@fisora.io', scope: 'super', status: 'active' },
  { id: 'a3', name: 'Maya Kusuma', email: 'maya@fisora.io', scope: 'admin', status: 'active' },
  { id: 'a4', name: 'Hendra Wibowo', email: 'hendra@fisora.io', scope: 'admin', status: 'inactive' },
];

export const activities: ActivityItem[] = [
  { id: 'ac1', actor: 'Alya Rahman', action: 'Menambahkan produk', target: 'Aplikasi Kasir Pro', time: '2026-12-22 14:32', category: 'Product' },
  { id: 'ac2', actor: 'Rizky Aditama', action: 'Menjual order', target: 'ORD-1042', time: '2026-12-22 11:05', category: 'Order' },
  { id: 'ac3', actor: 'Sari Wulandari', action: 'Menambahkan pengguna', target: 'Citra Dewi', time: '2026-12-21 09:18', category: 'User' },
  { id: 'ac4', actor: 'System', action: 'Backup database', target: 'production', time: '2026-12-20 02:00', category: 'System' },
  { id: 'ac5', actor: 'Alya Rahman', action: 'Mengubah harga produk', target: 'Analisis Keuangan', time: '2026-12-19 16:44', category: 'Product' },
  { id: 'ac6', actor: 'Maya Kusuma', action: 'Menghapus produk', target: 'Template Kosong', time: '2026-12-18 10:12', category: 'Product' },
  { id: 'ac7', actor: 'Rizky Aditama', action: 'Update stok produk', target: 'POS Tablet', time: '2026-12-17 15:27', category: 'Product' },
  { id: 'ac8', actor: 'Sari Wulandari', action: 'Mengaktifkan 2 pengguna', target: 'Dodi Pratama', time: '2026-12-16 08:55', category: 'User' },
];

export const orders: Order[] = [
  { id: 'ORD-1042', product: 'Aplikasi Kasir Pro', customer: 'Toko Maju', date: '2026-12-22', amount: 1499000000, status: 'completed' },
  { id: 'ORD-1041', product: 'Analisis Keuangan', customer: 'Kantor Nusantara', date: '2026-12-21', amount: 990000000, status: 'completed' },
  { id: 'ORD-1040', product: 'POS Tablet', customer: 'Toko Maju', date: '2026-12-20', amount: 890000000, status: 'pending' },
  { id: 'ORD-1039', product: 'Sistem Manajemen Inventor', customer: 'Kantor Nusantara', date: '2026-12-19', amount: 1299000000, status: 'completed' },
  { id: 'ORD-1038', product: 'Printer Thermal', customer: 'Warung Bersama', date: '2026-12-18', amount: 350000000, status: 'cancelled' },
  { id: 'ORD-1037', product: 'Integrasi API', customer: 'Startup Byte', date: '2026-12-17', amount: 1999000000, status: 'completed' },
];

export const customers: Customer[] = [
  { id: 'c1', name: 'Toko Maju', email: 'tokomaju@mail.co', company: 'Toko Maju', orders: 34, totalSpent: 5420000000 },
  { id: 'c2', name: 'Kantor Nusantara', email: 'hr@nusantara.co', company: 'Kantor Nusantara', orders: 21, totalSpent: 4130000000 },
  { id: 'c3', name: 'Warung Bersama', email: 'warung@mail.co', company: 'Warung Bersama', orders: 12, totalSpent: 980000000 },
  { id: 'c4', name: 'Startup Byte', email: 'hello@byte.id', company: 'Startup Byte', orders: 8, totalSpent: 1560000000 },
  { id: 'c5', name: 'Bimbel Digital', email: 'bimbel@mail.co', company: 'Bimbel Digital', orders: 5, totalSpent: 640000000 },
];

export const budgets: Budget[] = [
  { id: 'b1', name: 'Operasional', limit: 5000000000, used: 3850000000 },
  { id: 'b2', name: 'Pendidikan', limit: 2000000000, used: 1450000000 },
  { id: 'b3', name: 'Liburan', limit: 15000000000, used: 8200000000 },
  { id: 'b4', name: 'Kesehatan', limit: 1000000000, used: 640000000 },
];

export const savingsGoals: SavingsGoal[] = [
  { id: 'g1', title: 'Liburan ke Jepang', target: 15000000000, current: 8200000000 },
  { id: 'g2', title: 'DP Motor', target: 6000000000, current: 4500000000 },
  { id: 'g3', title: 'Tabungan Pendidikan', target: 10000000000, current: 6100000000 },
  { id: 'g4', title: 'Investasi', target: 25000000000, current: 9900000000 },
];

export const monthlyIncome = [8200000000, 9400000000, 8900000000, 10200000000, 11800000000, 12600000000];
export const monthlyExpense = [5100000000, 5600000000, 5900000000, 5400000000, 6300000000, 6800000000];
export const salesByMonth = [3400000000, 4100000000, 3900000000, 5200000000, 4800000000, 6100000000];

export const userGrowth = [320, 410, 520, 610, 740, 860];

export const spendingCategories = [
  { name: 'Makanan', amount: 1240000000 },
  { name: 'Transportasi', amount: 680000000 },
  { name: 'Tagihan', amount: 950000000 },
  { name: 'Hiburan', amount: 430000000 },
  { name: 'Lainnya', amount: 720000000 },
];

export const expenseTotal = spendingCategories.reduce((sum, c) => sum + c.amount, 0);
export const incomeTotal = monthlyIncome.reduce((sum, v) => sum + v, 0);
export const balanceTotal = incomeTotal - expenseTotal;

export function last6MonthsLabels(): string[] {
  const labels: string[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    labels.push(d.toLocaleDateString('id-ID', { month: 'short' }));
  }
  return labels;
}
