# Laundry Jaya

Aplikasi web sistem pencatatan transaksi laundry berbasis peran (*role-based*). Proyek ini dibuat sebagai **proyek tugas kuliah** untuk membantu pengelolaan transaksi cucian masuk, status pengerjaan, data pelanggan, layanan dan tarif, hingga laporan pendapatan.

---

## Fitur Utama

- **Login berbasis peran**: Autentikasi menggunakan JWT untuk tiga peran pengguna (`admin`, `pegawai`, dan `pemilik`) dengan halaman dashboard masing-masing.
- **Transaksi Baru**: Pencatatan cucian masuk dengan perhitungan total biaya otomatis, pilihan layanan, serta dukungan input transaksi cepat.
- **Cari Transaksi**: Pencarian transaksi berdasarkan kode atau nama pelanggan sekaligus pencatatan pelunasan pembayaran.
- **Pelanggan**: Pengelolaan data pelanggan yang digunakan saat membuat transaksi.
- **Layanan & Tarif**: Pengelolaan jenis layanan laundry beserta tarif per kilogram.
- **Antrean Cucian**: Pembaruan status pengerjaan cucian (`Diterima`, `Dicuci`, `Dikeringkan`, `Disetrika`, `Selesai`, `Diambil`) dengan pembaruan otomatis tiap 30 detik.
- **Riwayat Transaksi**: Penelusuran seluruh transaksi berdasarkan rentang tanggal, kode, atau nama pelanggan.
- **Laporan Pendapatan**: Rekap jumlah transaksi dan pendapatan pada rentang tanggal tertentu.
- **Nota Transaksi**: Tampilan nota transaksi yang siap dicetak.
- **Mode Terang & Gelap**: Pengaturan tema berbasis CSS *design tokens* yang mengikuti preferensi sistem (`prefers-color-scheme`) dan menyimpan pilihan pengguna di `localStorage`.
- **Efek Gelembung Halaman Login**: Animasi gelembung ringan murni CSS pada panel form login yang menyesuaikan warna tema dan menghormati `prefers-reduced-motion`.

---

## Teknologi yang Dipakai

### Frontend (`frontend/package.json`)
- **React** `^19.2.8` & **React DOM** `^19.2.8`
- **React Router DOM** `^7.18.4`
- **Axios** `^1.20.0`
- **Lucide React** `^1.57.0`
- **Vite** `^8.3.0` (`@vitejs/plugin-react` `^6.1.1`)
- **Oxlint** `^1.81.0`
- **CSS Murni** (`frontend/src/index.css`) dengan CSS variables untuk tema terang/gelap

### Backend (`backend/package.json`)
- **Node.js** (ES Modules)
- **Express** `^5.3.0`
- **PostgreSQL** (`pg` `^8.23.1`)
- **JSON Web Token** (`jsonwebtoken` `^9.0.3`)
- **Bcrypt** (`bcrypt` `^6.0.0`)
- **CORS** (`cors` `^2.8.6`)
- **Dotenv** (`dotenv` `^18.0.8`)
- **Nodemon** `^3.1.14` (devDependency)

---

## Prasyarat

- **Node.js** (disarankan versi LTS terbaru) dan **npm**
- **PostgreSQL** yang sudah berjalan (termasuk `pg_dump` jika ingin menggunakan skrip `npm run backup`)

---

## Langkah Instalasi dan Menjalankan

### 1. Siapkan Database PostgreSQL
Buat database kosong di PostgreSQL (misalnya `laundry_db`), lalu pastikan skema tabel (`users`, `pelanggan`, `layanan`, `transaksi`) sudah dibuat di database tersebut.

> **Catatan dari kode:** File `backend/src/db.js` hanya membuka koneksi pool PostgreSQL menggunakan `DATABASE_URL` dan **tidak** membuat tabel secara otomatis. Skrip pembuatan skema SQL belum disertakan di repositori ini.

### 2. Konfigurasi Environment Backend
Salin `backend/.env.example` menjadi `backend/.env`:

```bash
cp backend/.env.example backend/.env
```
*(Di Windows PowerShell, Anda bisa menggunakan `Copy-Item backend\.env.example backend\.env`.)*

Isi setiap variabel di `backend/.env`:

```env
DATABASE_URL=postgresql://user:isi-password-anda@localhost:5432/laundry_db
JWT_SECRET=isi-jwt-secret-acak-anda
PORT=5000
PG_BIN=

SEED_ADMIN_PASSWORD=isi-password-admin-anda
SEED_PEGAWAI_PASSWORD=isi-password-pegawai-anda
SEED_PEMILIK_PASSWORD=isi-password-pemilik-anda
```

Fungsi masing-masing variabel:
- `DATABASE_URL`: *Connection string* ke database PostgreSQL.
- `JWT_SECRET`: Kunci rahasia untuk menandatangani dan memverifikasi token JWT.
- `PORT`: Port server backend Express. Isi `5000` agar sesuai dengan konfigurasi proxy `/api` di `frontend/vite.config.js` (`http://localhost:5000`) dan CORS di `backend/src/server.js` (`http://localhost:5173`).
- `PG_BIN`: *(Opsional)* Path ke folder `bin` PostgreSQL jika `pg_dump` belum terdaftar di `PATH` sistem (hanya diperlukan untuk skrip `npm run backup`).
- `SEED_ADMIN_PASSWORD`: Password awal untuk akun `admin` saat menjalankan `seed.js`.
- `SEED_PEGAWAI_PASSWORD`: Password awal untuk akun `pegawai` saat menjalankan `seed.js`.
- `SEED_PEMILIK_PASSWORD`: Password awal untuk akun `pemilik` saat menjalankan `seed.js`.

### 3. Instal Dependensi Backend dan Frontend

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 4. Jalankan Seed Akun Awal (Opsional / Pertama Kali)
Dari folder `backend`, jalankan:

```bash
node src/seed.js
```

Skrip ini akan menambahkan akun `pemilik`, `admin`, dan `pegawai` ke tabel `users` (menggunakan `ON CONFLICT (username) DO NOTHING`, sehingga tidak menghapus data yang sudah ada).

### 5. Jalankan Backend
Dari folder `backend`:

```bash
npm run dev
```

Server akan berjalan di `http://localhost:5000` (sesuai `PORT` pada `.env`).

### 6. Jalankan Frontend
Buka terminal baru, masuk ke folder `frontend`, lalu jalankan:

```bash
npm run dev
```

### 7. Buka di Browser
Akses aplikasi melalui alamat:

```text
http://localhost:5173
```

---

## Peran Pengguna & Hak Akses

Berdasarkan `frontend/src/App.jsx` dan `frontend/src/menu.js`:

| Peran | Label | Rute & Hak Akses |
| :--- | :--- | :--- |
| `admin` | Admin / Kasir | `/admin` (Dashboard), `/admin/transaksi/baru` (Transaksi Baru), `/admin/transaksi` (Cari Transaksi & pelunasan), `/admin/transaksi/:id/nota` (Nota Transaksi), `/admin/pelanggan` (Pelanggan), `/admin/layanan` (Layanan & Tarif) |
| `pegawai` | Pegawai | `/pegawai` (Dashboard), `/pegawai/antrean` (Antrean Cucian) |
| `pemilik` | Pemilik | `/pemilik` (Dashboard), `/pemilik/riwayat` (Riwayat Transaksi), `/pemilik/laporan` (Laporan Pendapatan) |

Password akun uji/awal tidak ditulis di dalam kode sumber maupun repositori; nilainya diatur sendiri melalui variabel `SEED_ADMIN_PASSWORD`, `SEED_PEGAWAI_PASSWORD`, dan `SEED_PEMILIK_PASSWORD` di `backend/.env`.

---

## Struktur Folder Singkat

```text
.
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── src/
│       ├── backup.js          # Utilitas backup pg_dump ke backend/backups/
│       ├── db.js              # Konfigurasi koneksi pool PostgreSQL
│       ├── seed.js            # Seeder akun awal (mengambil password dari .env)
│       ├── server.js          # Entry point Express & pendaftaran route API
│       ├── uji-kinerja.js     # Skrip pengujian performa query transaksi
│       ├── middleware/
│       │   └── auth.js        # Middleware verifikasi JWT
│       └── routes/            # Endpoint API (auth, dashboard, pelanggan, layanan, transaksi, antrean, laporan)
└── frontend/
    ├── .gitignore
    ├── .oxlintrc.json
    ├── index.html             # HTML utama + skrip inisialisasi tema anti-flash
    ├── package.json
    ├── vite.config.js         # Konfigurasi Vite (port 5173 & proxy /api -> :5000)
    ├── public/
    └── src/
        ├── App.jsx            # Definisi routing dan proteksi peran
        ├── AuthContext.jsx    # State autentikasi pengguna
        ├── Layout.jsx         # Kerangka sidebar, topbar, dan dekorasi latar
        ├── ThemeContext.jsx   # State tema terang/gelap + localStorage
        ├── ThemeToggle.jsx    # Komponen tombol ganti tema
        ├── index.css          # Styling global & design tokens terang/gelap
        ├── menu.js            # Konfigurasi menu & tema warna per peran
        ├── ui.jsx             # Komponen UI bersama (StatCard, TransaksiTable, StatusBadge, dll.)
        └── pages/             # Halaman aplikasi (Login, Dashboard*, TransaksiBaru, CariTransaksi, Nota, Pelanggan, Layanan, Antrean, Riwayat, Laporan)
```

---

## Catatan Keamanan

- File `backend/.env` yang berisi kredensial database, `JWT_SECRET`, dan password seed **tidak ikut masuk ke repositori** karena sudah diabaikan oleh `.gitignore`.
- Jangan pernah mengunggah atau meng-commit file `.env` asli maupun file backup database (`backend/backups/`) ke repositori publik.
