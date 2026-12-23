# FISORA — Rancangan Database (Phase 4.2)

> Status: **DOKUMEN RANCANGAN — MENUNGGU PERSETUJUAN**
> Stack: TypeScript · PostgreSQL 16 · Drizzle ORM (`drizzle-orm` 0.45.x / `drizzle-kit` 0.31.x)
> Tidak ada perubahan UI/frontend, tidak ada tabel yang dibuat, `db:push` tidak dijalankan.

---

## 1. Ringkasan Audit

FISORA saat ini adalah aplikasi Next.js 14 (App Router) dengan tiga area peran (`/dashboard`, `/admin`, `/super-admin`), halaman landing (`/`), dan halaman AI (`/ai?role=...`). Seluruh data berasal dari modul statis `lib/data.ts`, tipe di `lib/types.ts`, serta state lokal `useState` / `localStorage` (`lib/hooks.ts`). Koneksi Drizzle sudah ada di `db/index.ts` dan `drizzle.config.ts`, tetapi `db/schema/index.ts` masih kosong (`export {}`) dan `db/migrations/` hanya berisi `.gitkeep`.

Tidak ada kode autentikasi, login, sesi, atau API route di repositori ini.

### Fitur interaktif yang sudah berjalan (must preserved)
| Fitur | Lokasi | Penyimpanan saat ini |
|---|---|---|
| Filter & pencarian transaksi | `app/dashboard/transactions/page.tsx` | state lokal |
| Tambah anggaran (nama, limit) | `app/dashboard/budget/page.tsx` | `localStorage: fisora.budgets` |
| Tambah tujuan tabungan (judul, target) | `app/dashboard/savings/page.tsx` | `localStorage: fisora.goals` |
| CRUD produk (tambah/edit/hapus/toggle status/detail) + filter | `app/admin/products/page.tsx` | `localStorage: fisora.products` |
| Filter order, customer, aktivitas, user | `app/admin/orders`, `customers`, `super-admin/users`, `activity-logs` | state lokal |
| Toggle status user (active/inactive) | `app/super-admin/users/page.tsx` | `localStorage: fisora.users` |
| Percakapan AI + New Chat + kirim pesan + balasan mock | `components/ai/AIAssistant.tsx` | `localStorage: fisora.chat.{role}` |
| Form profil & notifikasi (user/admin/super) | `app/*/settings/page.tsx` | `useState` saja (tidak persist) |
| Pencarian menu & toggle sidebar mobile | `components/layout/AppShell.tsx` | `useState` |

---

## 2. Daftar File yang Diaudit

**Konfigurasi & database (5)**
`package.json`, `drizzle.config.ts`, `docker-compose.yml`, `.env.example`, `db/index.ts`, `db/schema/index.ts`, `db/migrations/.gitkeep`

**Library (5)**
`lib/types.ts`, `lib/data.ts`, `lib/nav.ts`, `lib/hooks.ts`, `lib/utils.ts`

**App / Landing (10)**
`app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `components/landing/Navbar.tsx`, `Hero.tsx`, `Features.tsx`, `PersonalFinance.tsx`, `SalesSection.tsx`, `AISection.tsx`, `WhySection.tsx`, `CTA.tsx`, `Footer.tsx`

**Layout & UI (9)**
`components/layout/AppShell.tsx`, `components/ui/index.ts`, `badge.tsx`, `button.tsx`, `card.tsx`, `input.tsx`, `modal.tsx`, `progress.tsx`

**Dashboard / User (8)**
`app/dashboard/layout.tsx`, `app/dashboard/page.tsx`, `transactions/page.tsx`, `calendar/page.tsx`, `budget/page.tsx`, `savings/page.tsx`, `reports/page.tsx`, `settings/page.tsx`, `components/dashboard/widgets.tsx`, `TransactionList.tsx`, `CalendarPreview.tsx`

**Admin (9)**
`app/admin/layout.tsx`, `app/admin/page.tsx`, `products/page.tsx`, `sales/page.tsx`, `orders/page.tsx`, `customers/page.tsx`, `inventory/page.tsx`, `reports/page.tsx`, `settings/page.tsx`

**Super Admin (8)**
`app/super-admin/layout.tsx`, `app/super-admin/page.tsx`, `users/page.tsx`, `admins/page.tsx`, `analytics/page.tsx`, `activity-logs/page.tsx`, `ai-monitoring/page.tsx`, `settings/page.tsx`

**AI (2)**
`app/ai/page.tsx`, `components/ai/AIAssistant.tsx`

---

## 3. Daftar Seluruh Entitas (berasal dari kode)

| # | Entitas / Tabel | Sumber di kode | Domain | Kepemilikan |
|---|---|---|---|---|
| 1 | `users` | `UserAccount` + `AdminAccount` | Akun & autentikasi | Global (dikelola super admin) |
| 2 | `products` | `Product` | Bisnis / inventori | Global (admin) |
| 3 | `customers` | `Customer` | Bisnis | Global (admin) |
| 4 | `orders` | `Order` | Bisnis / penjualan | Global (admin) |
| 5 | `transactions` | `Transaction` | Keuangan pribadi | Per user (`user_id`) |
| 6 | `budgets` | `Budget` | Keuangan pribadi | Per user (`user_id`) |
| 7 | `savings_goals` | `SavingsGoal` | Keuangan pribadi | Per user (`user_id`) |
| 8 | `chat_conversations` | `ChatConversation` | AI Assistant | Per user + konteks role |
| 9 | `chat_messages` | `ChatMessage` | AI Assistant | Turunan conversation |
| 10 | `activity_logs` | `ActivityItem` | Audit platform | Global (super admin) |

**Bukan entitas tabel (derivasi / data statis frontend):**
`monthlyIncome`, `monthlyExpense`, `salesByMonth`, `userGrowth`, `spendingCategories`, `expenseTotal`, `incomeTotal`, `balanceTotal`, `Product.sold`, `Customer.orders`, `Customer.totalSpent`, `Budget.used` & `SavingsGoal.current` (disimpan sebagai kolom karena diedit langsung oleh UI, tidak dihitung otomatis), statistik `ai-monitoring` (`hourly`, `stats`, `recent AI activity`), angka landing/hook, dan `getMockReply()`.

**Tidak dibuat tabel baru untuk:** kategori (tidak ada UI manajemen kategori), pembayaran (kategori `Payment` hanya ada di `ActivityItem.category`), kuantitas order (tidak ada field quantity di `Order`), order item / line-item, notifikasi sebagai tabel terpisah, atau tabel sesi/token (infrastruktur auth, lihat Bagian 8).

---

## 4. Rancangan Kolom, Tipe Data, PK & FK

Konvensi: `uuid PRIMARY KEY DEFAULT gen_random_uuid()` (PostgreSQL 16 bawaan), `snake_case`, uang dalam rupiah bulat menggunakan `bigint` (Drizzle `bigint(..., { mode: 'number' })`, aman hingga 2^53), tanggal kalender `date`, timestamp `timestamptz`.

Enum tetap yang direkomendasikan (`pgEnum`): `user_role`, `account_status`, `product_status`, `order_status`, `transaction_type`, `activity_category`, `chat_role`, `chat_context`. Kategori bebas (`transactions.category`, `products.category`) tetap `varchar` karena tidak ada tabel master/CRUD kategori.

### 4.1 `users`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `UserAccount.id` / `AdminAccount.id` |
| `name` | `varchar(120)` | NO | — | `name` |
| `email` | `varchar(255)` | NO | — | `email`, **UNIQUE** |
| `password_hash` | `text` | YES | `NULL` | Kebutuhan fase autentikasi (belum ada di UI) |
| `role` | `user_role` (`'user' \| 'admin' \| 'super'`) | NO | `'user'` | `Role` / `UserAccount.role` / `AdminAccount.scope` |
| `status` | `account_status` (`'active' \| 'inactive'`) | NO | `'active'` | `status` |
| `joined_at` | `date` | NO | `current_date` | `joinedAt` |
| `last_active_at` | `date` | YES | `NULL` | `lastActive` |
| `notif_finance` | `boolean` | NO | `true` | `notifFinance` (`app/dashboard/settings`) |
| `notif_marketing` | `boolean` | NO | `false` | `notifMarketing` (`app/dashboard/settings`) |

> Catatan: `password_hash` nullable agar akun mock/seed bisa diisi tanpa kata sandi sampai fase auth. Opsi penyatuan `users` + `admins` memerlukan persetujuan (Bagian 9.1).

### 4.2 `products`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `Product.id` (`p1`, `p${Date.now()}`) |
| `name` | `varchar(255)` | NO | — | `name` (tanpa unique: form tidak memvalidasi duplikat) |
| `category` | `varchar(50)` | NO | — | `category`: `Software`, `Hardware`, `Layanan` |
| `price` | `bigint` | NO | — | `price`, CHECK `> 0` (validasi form) |
| `cost` | `bigint` | NO | — | `cost`, CHECK `>= 0` |
| `stock` | `integer` | NO | `0` | `stock`, CHECK `>= 0` (validasi form bilangan bulat) |
| `sold` | `integer` | NO | `0` | `sold`, CHECK `>= 0`; counter turunan dari order, saat ini hanya dibaca |
| `status` | `product_status` (`'terjual' \| 'belum-terjual'`) | NO | `'belum-terjual'` | `status`; **diedit manual** via form & toggle |

### 4.3 `customers`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `Customer.id` |
| `name` | `varchar(120)` | NO | — | `name` |
| `email` | `varchar(255)` | NO | — | `email`, **UNIQUE (direkomendasikan)** |
| `company` | `varchar(120)` | NO | — | `company` |

> `Customer.orders` dan `Customer.totalSpent` **tidak disimpan**: dihitung dari `orders` (`COUNT`, `SUM(amount)` untuk status `completed`).

### 4.4 `orders`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK** internal |
| `order_number` | `varchar(32)` | NO | — | `Order.id` (`ORD-1042`), **UNIQUE** |
| `product_id` | `uuid` | NO | — | **FK** → `products(id)` `ON DELETE RESTRICT`; dari `Order.product` (nama → ID) |
| `customer_id` | `uuid` | NO | — | **FK** → `customers(id)` `ON DELETE RESTRICT`; dari `Order.customer` (nama → ID) |
| `order_date` | `date` | NO | — | `Order.date` |
| `amount` | `bigint` | NO | — | `Order.amount`; snapshot nominal saat order (= `products.price` di mock) |
| `status` | `order_status` (`'completed' \| 'pending' \| 'cancelled'`) | NO | — | `Order.status` |

> Tidak ada `quantity` / `order_items` karena `Order` hanya memiliki satu `product` dan satu `amount`. `ON DELETE RESTRICT` menjaga riwayat order saat produk dihapus di UI (butuh konfirmasi, Bagian 9.3).

### 4.5 `transactions`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `Transaction.id` (`t1`...) |
| `user_id` | `uuid` | NO | — | **FK** → `users(id)` `ON DELETE CASCADE`; kepemilikan data pribadi |
| `date` | `date` | NO | — | `date` (`YYYY-MM-DD`) |
| `description` | `varchar(255)` | NO | — | `description` |
| `category` | `varchar(50)` | NO | — | `category`: Gaji, Makanan, Transportasi, Tagihan, Pendidikan, Hiburan, Kesehatan, Lainnya |
| `amount` | `bigint` | NO | — | `amount`, CHECK `> 0` |
| `type` | `transaction_type` (`'income' \| 'expense'`) | NO | — | `type` |

### 4.6 `budgets`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `Budget.id` (`b1`, `b${Date.now()}`) |
| `user_id` | `uuid` | NO | — | **FK** → `users(id)` `ON DELETE CASCADE` |
| `name` | `varchar(120)` | NO | — | `name`; **UNIQUE(user_id, name) direkomendasikan** |
| `limit_amount` | `bigint` | NO | — | `limit`, CHECK `> 0` (validasi form) |
| `used_amount` | `bigint` | NO | `0` | `used`, CHECK `>= 0`; diisi `0` saat tambah, **tidak** terhubung ke `transactions` di kode saat ini |

### 4.7 `savings_goals`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `SavingsGoal.id` (`g1`, `g${Date.now()}`) |
| `user_id` | `uuid` | NO | — | **FK** → `users(id)` `ON DELETE CASCADE` |
| `title` | `varchar(120)` | NO | — | `title` |
| `target_amount` | `bigint` | NO | — | `target`, CHECK `> 0` |
| `current_amount` | `bigint` | NO | `0` | `current`, CHECK `>= 0`; diisi `0` saat tambah, **tidak** terhubung ke `transactions` |

### 4.8 `chat_conversations`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `ChatConversation.id` (`c1`, `uid()`) |
| `user_id` | `uuid` | NO | — | **FK** → `users(id)` `ON DELETE CASCADE`; pengganti namespace `fisora.chat.{role}` |
| `role_context` | `chat_context` (`'user' \| 'admin' \| 'super'`) | NO | `'user'` | Konteks assistant dari `/ai?role=` (`ROLE_INFO`, `SUGGESTIONS`) |
| `title` | `varchar(120)` | NO | — | `title` (`Percakapan Utama`, `Percakapan N`) |
| `created_at` | `timestamptz` | NO | `now()` | Urutan daftar percakapan |

### 4.9 `chat_messages`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `ChatMessage.id` (`uid()`) |
| `conversation_id` | `uuid` | NO | — | **FK** → `chat_conversations(id)` `ON DELETE CASCADE` |
| `role` | `chat_role` (`'user' \| 'assistant'`) | NO | — | `ChatMessage.role` |
| `text` | `text` | NO | — | `ChatMessage.text` |
| `created_at` | `timestamptz` | NO | `now()` | `ChatMessage.time` (`HH:mm` diformat saat render) |

### 4.10 `activity_logs`
| Kolom | Tipe | Null | Default | Mapping / Keterangan |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | **PK**; `ActivityItem.id` (`ac1`...) |
| `actor_user_id` | `uuid` | YES | `NULL` | **FK** → `users(id)` `ON DELETE SET NULL`; `NULL` untuk `System` / aktor yang belum ada di `users` |
| `actor_name` | `varchar(120)` | NO | — | Snapshot `actor` (`System`, `Alya Rahman`, dll.) |
| `action` | `varchar(255)` | NO | — | `action` |
| `target` | `varchar(255)` | NO | — | `target` (polimorfik: nama produk, `ORD-1042`, nama user, `production`) |
| `category` | `activity_category` (`'User' \| 'Product' \| 'Order' \| 'Payment' \| 'System'`) | NO | — | `category`; filter di `activity-logs` |
| `occurred_at` | `timestamptz` | NO | `now()` | `time` (`YYYY-MM-DD HH:mm`) |

---

## 5. Relasi Antar Tabel

```mermaid
erDiagram
    users ||--o{ transactions : owns
    users ||--o{ budgets : owns
    users ||--o{ savings_goals : owns
    users ||--o{ chat_conversations : owns
    users ||--o{ activity_logs : "actor (nullable)"
    chat_conversations ||--o{ chat_messages : contains
    products ||--o{ orders : "ordered in"
    customers ||--o{ orders : "places"
```

| Relasi | Kardinalitas | FK | On Delete | Alur fitur |
|---|---|---|---|---|
| `users` → `transactions` | 1 : N | `transactions.user_id` | CASCADE | Dashboard, Transactions, Calendar, Reports, Spending Categories, AI User |
| `users` → `budgets` | 1 : N | `budgets.user_id` | CASCADE | Dashboard Budget panel, `/dashboard/budget`, AI User |
| `users` → `savings_goals` | 1 : N | `savings_goals.user_id` | CASCADE | Dashboard Savings panel, `/dashboard/savings`, AI User |
| `users` → `chat_conversations` | 1 : N | `chat_conversations.user_id` | CASCADE | `/ai` (per konteks role) |
| `chat_conversations` → `chat_messages` | 1 : N | `chat_messages.conversation_id` | CASCADE | `/ai` thread pesan |
| `users` → `activity_logs` | 0..1 : N | `activity_logs.actor_user_id` | SET NULL | `/super-admin/activity-logs`, dashboard recent activity |
| `products` → `orders` | 1 : N | `orders.product_id` | RESTRICT | `/admin/products`, Sales, Orders, Inventory, Reports, AI Admin |
| `customers` → `orders` | 1 : N | `orders.customer_id` | RESTRICT | `/admin/customers`, Orders, Sales, AI Admin |

Tidak ada FK langsung antar `transactions` ↔ `budgets` ↔ `savings_goals` maupun `orders` ↔ `products.sold` karena tidak ada alur yang menghubungkannya di kode saat ini (lihat Bagian 9.3).

---

## 6. Index & Unique Constraints

| Tabel | Constraint / Index | Kolom | Tujuan |
|---|---|---|---|
| `users` | PRIMARY KEY | `id` | identitas |
| `users` | **UNIQUE** | `email` | identitas login, import `users` + `admins` |
| `users` | INDEX | `(role, status)` | filter `/super-admin/users`, `/super-admin/admins`, dashboard role count |
| `users` | INDEX | `joined_at` | grafik pertumbuhan pengguna |
| `users` | INDEX | `last_active_at` | "User Terbaru" (`super-admin/analytics`) |
| `products` | PRIMARY KEY | `id` | identitas |
| `products` | INDEX | `category` | filter kategori & pie chart `admin/reports` |
| `products` | INDEX | `status` | filter status & "Unsold Products" |
| `products` | INDEX | `sold DESC` | "Top Produk Terlaris" |
| `products` | INDEX | `stock` | "Low Stock" & Inventory Overview |
| `customers` | PRIMARY KEY | `id` | identitas |
| `customers` | **UNIQUE** *(rekomendasi)* | `email` | pencarian/identitas pelanggan |
| `customers` | INDEX | `name`, `company` | pencarian `/admin/customers` |
| `orders` | PRIMARY KEY | `id` | identitas internal |
| `orders` | **UNIQUE** | `order_number` | kode order `ORD-xxxx` |
| `orders` | INDEX | `order_date DESC` | "Recent Sales" & `salesByMonth` |
| `orders` | INDEX | `status` | filter & statistik Revenue/Pending |
| `orders` | INDEX | `product_id` | join produk & agregasi terlaris |
| `orders` | INDEX | `customer_id` | join pelanggan & `totalSpent` |
| `transactions` | PRIMARY KEY | `id` | identitas |
| `transactions` | INDEX | `(user_id, date DESC)` | list, kalender, ringkasan bulanan |
| `transactions` | INDEX | `(user_id, category)` | filter & spending categories |
| `transactions` | INDEX | `(user_id, type)` | income/expense total |
| `budgets` | PRIMARY KEY | `id` | identitas |
| `budgets` | **UNIQUE** *(rekomendasi)* | `(user_id, name)` | cegah anggaran ganda per user |
| `budgets` | INDEX | `user_id` | query per pemilik |
| `savings_goals` | PRIMARY KEY | `id` | identitas |
| `savings_goals` | INDEX | `user_id` | query per pemilik |
| `chat_conversations` | PRIMARY KEY | `id` | identitas |
| `chat_conversations` | INDEX | `(user_id, role_context, created_at DESC)` | daftar chat per user & konteks |
| `chat_messages` | PRIMARY KEY | `id` | identitas |
| `chat_messages` | INDEX | `(conversation_id, created_at)` | urutan pesan |
| `activity_logs` | PRIMARY KEY | `id` | identitas |
| `activity_logs` | INDEX | `occurred_at DESC` | aktivitas terbaru |
| `activity_logs` | INDEX | `category` | filter kategori |
| `activity_logs` | INDEX | `actor_user_id` | aktivitas per aktor |

---

## 7. Pemetaan Mock Data → Tabel Database

### 7.1 Ekspor `lib/data.ts`
| Ekspor | Tabel | Transformasi |
|---|---|---|
| `transactions` (15 baris `t1`–`t15`) | `transactions` | `user_id` diisi dari user login; `id` lama → UUID saat seed |
| `products` (8 baris `p1`–`p8`) | `products` | langsung; `id` lama → UUID |
| `users` (6 baris `u1`–`u6`) | `users` | `role` `'Admin'`/`'User'`/`'Super Admin'` → `'admin'`/`'user'`/`'super'`; `joinedAt`→`joined_at`; `lastActive`→`last_active_at` |
| `admins` (4 baris `a1`–`a4`) | `users` (opsi A) | `scope`→`role`; `status` langsung; nama/email tidak tumpang tindih dengan `users` → perlu baris baru bila disatukan |
| `activities` (8 baris `ac1`–`ac8`) | `activity_logs` | `actor`→`actor_name` (+ `actor_user_id` bila cocok, `NULL` untuk `System`); `time`→`occurred_at`; `target` tetap teks |
| `orders` (6 baris `ORD-1037`–`ORD-1042`) | `orders` | `id`→`order_number`; `product`→`product_id` (cocokkan `products.name`); `customer`→`customer_id` (cocokkan `customers.name`); `date`→`order_date` |
| `customers` (5 baris `c1`–`c5`) | `customers` | `orders` & `totalSpent` **dibuang**, dihitung dari `orders` |
| `budgets` (4 baris `b1`–`b4`) | `budgets` | `user_id` dari user login; `limit`→`limit_amount`; `used`→`used_amount` |
| `savingsGoals` (4 baris `g1`–`g4`) | `savings_goals` | `user_id` dari user login; `target`→`target_amount`; `current`→`current_amount` |
| `monthlyIncome`, `monthlyExpense` | derivasi | `SUM(amount)` `transactions` per bulan (`type='income'` / `'expense'`) |
| `spendingCategories`, `expenseTotal` | derivasi | `transactions` `type='expense'` GROUP BY `category` |
| `incomeTotal`, `balanceTotal` | derivasi | `SUM(income)` − `SUM(expense)` |
| `salesByMonth` | derivasi | `SUM(amount)` `orders` `status='completed'` GROUP BY bulan |
| `userGrowth` | derivasi parsial | `COUNT(*) users` GROUP BY bulan `joined_at`; angka mock 320–860 **tidak dapat** direkonstruksi dari 6 baris `users` |

### 7.2 Data non-`lib/data.ts`
| Sumber | Tabel | Keterangan |
|---|---|---|
| `lib/types.ts`: `ChatConversation`, `ChatMessage`, `Role` | `chat_conversations`, `chat_messages` | State `fisora.chat.{role}` di `AIAssistant.tsx`; `getMockReply()` bukan data |
| `app/super-admin/ai-monitoring/page.tsx`: `hourly`, `stats`, `recent AI activity` | **tidak ada tabel** | Data simulasi frontend; tidak dibuat tabel tanpa kebutuhan bisnis baru |
| `app/dashboard/settings`, `admin/settings`, `super-admin/settings` | `users` | `name`/`email`/`role` + `notif_finance`/`notif_marketing`; saat ini `useState` tanpa persist |
| `components/landing/*`, `Hero`, `PersonalFinance`, `SalesSection`, `AISection` | **tidak ada tabel** | Statis / copywriting landing (Rp 84,5 M, 8.000+ pengguna, dll.) |
| `components/dashboard/TransactionList.tsx` `categoryIcons` | referensi UI | Daftar kategori yang dikenal (Gaji, Makanan, Transportasi, Tagihan, Pendidikan, Hiburan, Kesehatan, Lainnya) |
| `app/admin/products/page.tsx` `categories` | referensi UI | `Software`, `Hardware`, `Layanan` |

---

## 8. Kebutuhan Autentikasi & Relasi User dengan Data Miliknya

### 8.1 Kondisi saat ini (audit)
- Tidak ada halaman login/registrasi, middleware, API route, atau dependensi auth di `package.json`.
- `Role` di `lib/types.ts` = `'user' | 'admin' | 'super'`.
- `/ai` mengambil peran dari query string `?role=` (`app/ai/page.tsx`), bukan dari sesi.
- `AppShell` menampilkan hardcode "Admin User / Administrator" (`components/layout/AppShell.tsx:86-87`).
- Halaman settings mengisi hardcode `Alya Rahman / ayla@fisora.io` (user & admin) dan `Super Admin / super@fisora.io`.
- Tidak ada pemisahan data per user: semua komponen membaca array global dari `lib/data.ts`.

### 8.2 Kebutuhan yang teridentifikasi dari kode (untuk fase auth)
1. **Identitas**: `users.email` unik + `password_hash` untuk login; `users.status = 'active'` sebagai syarat akses (field sudah ada di `UserAccount` & `AdminAccount`).
2. **Sesi**: perlu mekanisme sesi/httpOnly cookie yang memetakan request → `users.id` + `users.role` (belum ada di kode; tidak dibuat tabel pada rancangan ini).
3. **Otorisasi berdasarkan peran** (sesuai `lib/nav.ts` & layout):
   - `/dashboard/**` → `user` (lihat catatan inkonsistensi 9.2)
   - `/admin/**` → `admin`, `super`
   - `/super-admin/**` → `super`
   - `/ai` → `role_context` berasal dari sesi, menggantikan `?role=` (opsi demo tanpa login perlu diputuskan terpisah)
4. **Kepemilikan data (ownership)**:
   - `user_id` wajib pada `transactions`, `budgets`, `savings_goals`, `chat_conversations`; `chat_messages` melalui `conversation_id`.
   - Setiap query data pribadi difilter `WHERE user_id = session.user_id`.
   - `users` dapat dibaca/diubah `role` & `status`-nya hanya oleh `super` (`/super-admin/users`, `/super-admin/admins`).
   - `products`, `customers`, `orders`, `activity_logs` bersifat global untuk area `admin`/`super`.
   - `users.name`, `email`, `notif_finance`, `notif_marketing` dapat diubah oleh pemiliknya sendiri melalui halaman settings; peran tidak boleh diubah sendiri (saat ini dropdown role ada di form settings → perlu kebijakan auth).
5. **Audit**: `activity_logs.actor_user_id` diisi dari sesi saat aksi CRUD produk, order, user; `NULL` untuk `System`.

---

## 9. Temuan & Keputusan yang Membutuhkan Persetujuan

### 9.1 `users` vs `admins` (dua daftar akun terpisah)
`users` (`u1`–`u6`) sudah memuat peran `'Admin'` dan `'Super Admin'`, sementara `admins` (`a1`–`a4`) adalah daftar terpisah dengan `scope: 'admin' | 'super'` tanpa `joinedAt`/`lastActive`. Aktor di `activities` memakai nama dari **kedua** daftar.
- **Rekomendasi (Opsi A)**: satukan ke satu tabel `users` dengan `role`; `/super-admin/admins` = `SELECT * FROM users WHERE role IN ('admin','super')`. Dampak: `Total Users` dan `Total Admins` di dashboard tidak lagi dua array independen.
- **Opsi B**: pertahankan dua tabel (`users` + `admin_accounts`) bila kedua populasi memang berbeda secara bisnis.
- **Perlu diputuskan sebelum implementasi.**

### 9.2 Inkonsistensi peran pada `/dashboard/settings`
`app/dashboard/settings/page.tsx` menampilkan profil `Alya Rahman` dengan `role = 'Admin'` (sama dengan `users.u1`), namun berada di bawah `/dashboard` (area user). Dropdown role di halaman settings user/admin/super juga mengizinkan perubahan role sendiri. Perlu diputuskan apakah profil demo tersebut adalah user dengan peran admin atau data contoh yang keliru.

### 9.3 Field turunan yang masih diedit manual
- `products.sold`, `customers.orders`, `customers.totalSpent` → di mock tidak konsisten dengan 6 baris `orders`; tidak ada alur penambahan order di UI.
- `budgets.used`, `savings_goals.current` → ditambah dengan nilai `0`, tidak ada transaksi/setoran yang mempengaruhinya.
- `products.status` → ditoggle manual meski ada `sold` (bukan turunan otomatis).
- Rancangan **mempertahankan perilaku ini** (`sold` dan `status` tetap kolom tersimpan; `used`/`current` tetap kolom) agar tidak mengubah fitur berjalan. Otomatisasi agregasi/penurunan stok **tidak ditambahkan** tanpa persetujuan bisnis.

### 9.4 `order_number` & ID lama
`orders.id` berformat `ORD-1042`, sedangkan entitas lain memakai `id` string pendek. Rancangan memisahkan `id` (UUID) dan `order_number` (`ORD-xxxx`, unique). Saat seed, `p1` → UUID baru; bila dibutuhkan ID lama tetap terbaca di UI, perlu diputuskan apakah menyimpan `legacy_id` atau memakai UUID sepenuhnya.

### 9.5 Data analitik historis tanpa sumber
`userGrowth` ([320..860]) dan `salesByMonth` / `monthlyIncome` / `monthlyExpense` (6 bulan) adalah array statis. `monthlyIncome`/`monthlyExpense`/`salesByMonth` dapat diturunkan dari `transactions`/`orders` setelah seed 6 bulan, tetapi `userGrowth` tidak bisa direkonstruksi dari 6 baris `users`. Perlu keputusan: ganti dengan agregasi nyata atau pertahankan mockUntil data historis tersedia.

---

## 10. Rekomendasi Implementasi Tahap Berikutnya

1. **Phase 4.3 — Persetujuan rancangan**: tinjau keputusan 9.1–9.5, kunci daftar tabel & enum.
2. **Phase 4.4 — Skema Drizzle**: implementasi `db/schema/*.ts` (satu file per domain atau terpusat), ekspor relasi via `relations()`, `pgEnum`, dan `drizzle(db, { schema })` di `db/index.ts`. **Belum** menjalankan `db:push` / `db:migrate`.
3. **Phase 4.5 — Migrasi & Seed**: `npm run db:generate` → review SQL → `npm run db:migrate`; seed `lib/data.ts` ke PostgreSQL dengan ID deterministik untuk demo, termasuk pemetaan `orders.product`/`orders.customer` ke FK dan `actor_user_id`.
4. **Phase 4.6 — Autentikasi & Otorisasi**: sesi httpOnly cookie, middleware/route guard per peran, ganti `?role=` pada `/ai` dengan peran sesi, terapkan `user_id` pada query personal finance.
5. **Phase 4.7 — API & Integrasi Bertahap**: Route Handlers / Server Actions per domain, lalu ganti `usePersistentState` & impor `lib/data.ts` per halaman satu per satu (mulai dari `budgets`, `savings`, `products`, `users`, `chat`), tanpa mengubah komponen UI/tampilan.
6. **Verifikasi**: `npm run typecheck`, `npm run lint`, `npm run build`, serta uji CRUD & isolasi data antar user.

> **Berhenti di sini.** Tidak ada tabel yang dibuat dan `db:push` tidak dijalankan sebelum rancangan ini disetujui.
