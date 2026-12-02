# Product Requirements Document (PRD)
## Website Resmi PAC IPNU IPPNU Kecamatan Bangsri

**Versi Dokumen:** 1.0  
**Status:** Siap Dikembangkan  
**Organisasi:**  PAC IPNU IPPNU Kecamatan Bangsri  

**Visi Misi Organisasi:**
*Visi:* Mewujudkan pelajar yang aktif, interaktif dalam berkomunikasi dan berkolaborasi  untuk mewujudkan kader militan yang bertanggungjawab

*Misi:*
1. Pendampingan kaderisasi yang terstruktur 
2. Optimalisasi komunikasi yang aktif dan terbuka untuk mendukung kreativitas kader
3. Penguatan kualitas kegiatan yang menarik untuk meningkatkan daya tarik pelajar

---

## 1. Ringkasan Eksekutif

### 1.1 Latar Belakang & Tujuan
Website resmi **PAC IPNU IPPNU Kecamatan Bangsri** dibangun sebagai pusat informasi digital, wadah literasi kader, arsip dokumentasi kegiatan, serta media komunikasi organisasi kepada pelajar, kader, alumni, dan masyarakat umum di Kecamatan Bangsri.

### 1.2 Target Pengguna
1. **Pengunjung Umum / Pelajar / Kader:** Mengakses informasi profil organisasi, jadwal kegiatan, galeri dokumentasi, membaca karya tulis kader, dan mengikuti berita terbaru.
2. **Pengurus / Admin Organisasi:** Mengelola konten secara mandiri (tambah, edit, hapus) melalui *Admin Panel* tanpa perlu menyentuh kode program.

---

## 2. Arsitektur & Tech Stack

Seluruh arsitektur dirancang agar hemat biaya (*low-cost/free tier*), cepat diakses, mudah dikelola, dan ramah SEO.

| Komponen | Teknologi / Layanan | Fungsi Utama |
| :--- | :--- | :--- |
| **Framework Fullstack** | **Next.js (App Router)** | *Frontend* & *Backend API Routes*, dukungan SSR/ISR untuk SEO & *Open Graph* (preview link WhatsApp). |
| **Styling & Komponen UI** | **Tailwind CSS + shadcn/ui** | Desain responsif, komponen kalender interaktif, *modal*, *table*, dan *form* di Admin Panel. |
| **Ikonografi** | **Lucide React** | Ikon ringan untuk *Floating Bottom Navigation* (mobile) dan dashboard admin. |
| **Rich Text Editor** | **Tiptap** atau **React Quill** | Editor penulisan artikel untuk modul **Karya** dan **Kabar**. |
| **Database & Auth** | **Supabase (Free Tier)** | Database PostgreSQL untuk menyimpan teks/relasi data dan sistem autentikasi login admin. |
| **Media Storage** | **Cloudinary (Free Tier)** | Penyimpanan foto (Hero, Dokumentasi, Thumbnail) dengan kompresi otomatis ke format WebP. |
| **Keep-Alive Automation** | **cron-job.org** | Mengakses *endpoint* API website setiap 3 hari sekali agar database Supabase Free Tier tidak *auto-pause*. |
| **Hosting & Deployment** | **Vercel (Hobby Plan)** | Hosting gratis berbasis GitHub dengan SSL (HTTPS) otomatis. |
| **Domain** | **Custom Domain** (`.or.id` / `.my.id`) | Identitas resmi website yang dihubungkan ke Vercel melalui pengaturan DNS. |

---

## 3. Struktur Navigasi & Komponen Global

### 3.1 Menu Utama (5 Item)
1. **Home** (`/`)
2. **Tentang Kami** (`/tentang-kami`)
3. **Karya** (`/karya`)
4. **Kabar** (`/kabar`)
5. **Contact** (Aksi: *Smooth scroll* otomatis menuju bagian **Footer** di halaman yang sedang aktif).

### 3.2 Perilaku Navbar (Responsif)
* **Tampilan Desktop (`>= 768px`):**
  * Menggunakan gaya **Floating Navbar** (mengambang di bagian atas tengah layar dengan sudut membulat, efek *backdrop-blur*, dan bayangan halus).
  * Menampilkan Logo PAC IPNU IPPNU di sisi kiri dan 5 menu utama di sisi kanan/tengah.
* **Tampilan Mobile (`< 768px`):**
  * **Bagian Atas:** Hanya menampilkan **Logo organisasi** di dalam wadah mengambang berbentuk **lingkaran** (*floating circular badge*) dengan latar belakang senada dengan gaya navbar.
  * **Bagian Bawah:** Navigasi berubah menjadi **Floating Bottom Navigation Bar** (mengambang di bagian bawah layar) yang berisi 5 menu utama dilengkapi ikon (*Lucide React*) dan label singkat agar mudah dijangkau ibu jari.

### 3.3 Footer
* Berfungsi juga sebagai target tujuan saat menu **Contact** diklik (`id="footer-contact"`).
* **Konten Footer:**
  * Identitas singkat & Logo PAC IPNU IPPNU Kecamatan Bangsri.
  * Navigasi cepat ke seluruh halaman dan bagian penting (Home, Tentang Kami, Kalender, Dokumentasi, Karya, Kabar).
  * Informasi **Contact Person** (Nomor WhatsApp pengurus/admin yang bisa langsung diklik, email organisasi, alamat sekretariat, serta tautan media sosial seperti Instagram/YouTube/TikTok).
  * Hak cipta (*Copyright*).

---

## 4. Spesifikasi Halaman Publik

### 4.1 Halaman Home (`/`)
Terdiri dari 7 bagian (*section*) berurutan dari atas ke bawah:

1. **Hero Banner**
   * Latar belakang berupa foto kegiatan organisasi yang diberi efek samar (*opacity* rendah / *dark gradient overlay*) agar teks tetap terbaca jelas.
   * Menampilkan desain grafis logo PAC IPNU IPPNU Kecamatan Bangsri.
   * Nama organisasi **"PAC IPNU IPPNU KECAMATAN BANGSRI"** menggunakan tipografi yang tegas, modern, dan mencolok.
2. **Tentang PAC IPNU IPPNU Kecamatan Bangsri**
   * Menampilkan 1 paragraf singkat yang merangkum profil dan peran organisasi.
3. **Visi & Misi**
   * Menampilkan Visi dan poin-poin Misi organisasi secara ringkas dalam tata letak kartu (*card*) yang rapi.
4. **Kalender Kegiatan (Interaktif)**
   * Layout 2 kolom (di desktop) atau bertumpuk (di mobile):
     * **Kiri:** Komponen Kalender bulanan. Tanggal yang memiliki jadwal kegiatan akan ditandai secara visual (misalnya titik warna hijau/emas atau *highlight*).
     * **Kanan:** *Container* Deskripsi Kegiatan.
   * **Alur Interaksi:**
     * Secara *default* menampilkan pesan panduan (misal: *"Pilih tanggal yang ditandai untuk melihat detail kegiatan"*) atau otomatis menampilkan kegiatan terdekat.
     * Pengguna **hanya bisa melihat detail jika memilih tanggal yang memiliki kegiatan**; menampilkan Judul Kegiatan, Tanggal/Waktu, Lokasi, dan Deskripsi singkat.
5. **Dokumentasi**
   * Galeri foto yang **dikelompokkan berdasarkan kegiatan** (format album/kartu kegiatan, misal: *Makesta Raya 2026*, *Rapat Kerja*, dll.).
   * Saat salah satu kartu kegiatan diklik, muncul tampilan *modal/lightbox* atau halaman detail galeri yang menampilkan seluruh foto dari kegiatan tersebut.
6. **Karya (Preview)**
   * Menampilkan beberapa karya terbaru (misal: 3–6 item) lengkap dengan *badge* kategori (**Opini, Esai, Artikel, Kolom, Resensi**), judul, nama penulis, dan *thumbnail*.
   * Dilengkapi tombol **"Lihat Karya Lainnya"** yang mengarahkan (*redirect*) pengguna ke halaman `/karya`.
7. **Kabar (Preview)**
   * Menampilkan beberapa berita terbaru (misal: 3–4 berita) dengan *thumbnail*, tanggal terbit, judul, dan cuplikan singkat.
   * Dilengkapi tombol **"Lihat Berita Lainnya"** yang mengarahkan (*redirect*) pengguna ke halaman `/kabar`.

### 4.2 Halaman Tentang Kami (`/tentang-kami`)
* Menampilkan profil lengkap namun tetap padat:
  1. **Tentang PAC IPNU IPPNU Kecamatan Bangsri** (1 paragraf singkat, tersinkronisasi dari database).
  2. **Visi & Misi** (Visi dan Misi singkat, tersinkronisasi dari database).

### 4.3 Halaman Karya (`/karya` & `/karya/[slug]`)
* **Halaman Daftar (`/karya`):**
  * Fitur filter berdasarkan kategori: **Semua, Opini, Esai, Artikel, Kolom, Resensi**.
  * Fitur pencarian judul/penulis (opsional, direkomendasikan).
  * Daftar kartu karya dengan *pagination* atau tombol *Load More*.
* **Halaman Detail (`/karya/[slug]`):**
  * Menampilkan judul, kategori, nama penulis, tanggal publikasi, gambar *thumbnail*, isi konten lengkap (hasil *render* dari Rich Text Editor), serta tombol bagikan (*Share* ke WhatsApp/Copy Link).

### 4.4 Halaman Kabar (`/kabar` & `/kabar/[slug]`)
* **Halaman Daftar (`/kabar`):**
  * Menampilkan seluruh berita organisasi diurutkan dari yang paling baru.
  * Fitur pencarian berita dan *pagination*.
* **Halaman Detail (`/kabar/[slug]`):**
  * Menampilkan judul berita, tanggal, foto utama, isi berita lengkap, dan rekomendasi berita terbaru lainnya.

---

## 5. Spesifikasi Admin Panel (`/admin`)

Admin Panel hanya dapat diakses oleh pengurus yang memiliki akun terdaftar di Supabase Auth.

### 5.1 Autentikasi (`/admin/login`)
* Halaman login menggunakan Email dan Password via **Supabase Auth**.
* *Middleware* Next.js melindungi seluruh rute `/admin/*` agar pengunjung yang belum login otomatis diarahkan ke `/admin/login`.

### 5.2 Dashboard Utama (`/admin`)
* Menampilkan ringkasan statistik: Total Karya, Total Kabar, Total Album Dokumentasi, dan Jumlah Kegiatan Mendatang.
* Akses cepat (*Quick Actions*) untuk membuat Kabar baru, Karya baru, atau jadwal kegiatan.

### 5.3 Modul CRUD (Create, Read, Update, Delete)
1. **Manajemen Profil & Pengaturan Situs:**
   * Edit teks "Tentang Kami" (1 paragraf).
   * Edit teks "Visi" dan "Misi".
   * Edit informasi "Contact Person" (WhatsApp, Email, Alamat, Media Sosial) yang tampil di Footer.
   * Ganti foto latar Hero Banner (upload ke Cloudinary).
2. **Manajemen Kalender Kegiatan:**
   * Tambah, edit, dan hapus kegiatan (Judul, Tanggal, Jam/Waktu, Lokasi, Deskripsi).
3. **Manajemen Dokumentasi:**
   * Buat album kegiatan baru (Nama Kegiatan, Tanggal Kegiatan, Deskripsi singkat).
   * Upload banyak foto (*multiple upload*) langsung ke **Cloudinary** dan menyimpan array URL-nya ke Supabase.
   * Hapus foto tertentu atau hapus seluruh album kegiatan.
4. **Manajemen Karya:**
   * Tambah, edit, dan hapus karya.
   * Input: Judul (otomatis generate `slug`), Penulis, Pilihan Kategori (`Opini`, `Esai`, `Artikel`, `Kolom`, `Resensi`), Upload Thumbnail (Cloudinary), dan Isi Konten (*Rich Text Editor*).
   * Status publikasi (*Draft* / *Published*).
5. **Manajemen Kabar:**
   * Tambah, edit, dan hapus berita.
   * Input: Judul (otomatis generate `slug`), Upload Thumbnail (Cloudinary), Tanggal, dan Isi Berita (*Rich Text Editor*).
   * Status publikasi (*Draft* / *Published*).

---

## 6. Rancangan Skema Database (Supabase PostgreSQL)

### 6.1 Daftar Tabel

#### 1. `site_settings`
Menyimpan data profil statis dan kontak (hanya 1 baris data aktif).
* `id` (int, PK, default: 1)
* `tentang_kami` (text)
* `visi` (text)
* `misi` (jsonb / text array)
* `hero_image_url` (text)
* `contact_whatsapp` (text)
* `contact_email` (text)
* `contact_address` (text)
* `social_links` (jsonb — misal: `{ instagram, tiktok, youtube }`)
* `updated_at` (timestamptz)

#### 2. `kegiatan` (Kalender Kegiatan)
* `id` (uuid, PK)
* `judul` (text, not null)
* `tanggal` (date, not null)
* `waktu` (text — misal: "08.00 - Selesai")
* `lokasi` (text)
* `deskripsi` (text)
* `created_at` (timestamptz)

#### 3. `dokumentasi` (Album Kegiatan)
* `id` (uuid, PK)
* `nama_kegiatan` (text, not null)
* `tanggal_kegiatan` (date)
* `cover_url` (text)
* `foto_urls` (jsonb / text array — berisi daftar URL foto dari Cloudinary)
* `created_at` (timestamptz)

#### 4. `karya`
* `id` (uuid, PK)
* `judul` (text, not null)
* `slug` (text, unique, not null)
* `penulis` (text, not null)
* `kategori` (text, not null — constraint: `'Opini'`, `'Esai'`, `'Artikel'`, `'Kolom'`, `'Resensi'`)
* `thumbnail_url` (text)
* `isi_konten` (text, not null)
* `is_published` (boolean, default: true)
* `created_at` (timestamptz)
* `updated_at` (timestamptz)

#### 5. `kabar`
* `id` (uuid, PK)
* `judul` (text, not null)
* `slug` (text, unique, not null)
* `thumbnail_url` (text)
* `isi_berita` (text, not null)
* `is_published` (boolean, default: true)
* `created_at` (timestamptz)
* `updated_at` (timestamptz)

### 6.2 Keamanan Database (Row Level Security / RLS)
* **Public (`anon`):** Hanya diizinkan melakukan operasi `SELECT` (membaca data) pada seluruh tabel (khusus `karya` dan `kabar`, hanya baris dengan `is_published = true`).
* **Admin (`authenticated`):** Diizinkan melakukan `SELECT`, `INSERT`, `UPDATE`, dan `DELETE` pada seluruh tabel.

---

## 7. Integrasi Cloudinary & Mekanisme Keep-Alive Supabase

### 7.1 Alur Upload Gambar ke Cloudinary
1. Admin memilih file gambar pada form di Admin Panel.
2. Frontend/API Route mengunggah gambar ke **Cloudinary** (menggunakan *Upload Preset* khusus atau *Signed Upload* via Next.js API Route agar API Secret tetap aman).
3. Cloudinary mengembalikan `secure_url` (tambahkan parameter transformasi otomatis `f_auto,q_auto` agar gambar otomatis disajikan dalam format WebP yang ringan).
4. URL tersebut disimpan ke kolom terkait di database Supabase.

### 7.2 Mekanisme Anti-Pause Supabase (`cron-job.org`)
Supabase Free Tier akan menjeda (*pause*) proyek jika tidak ada aktivitas database selama 7 hari berturut-turut.
1. Buat satu *API Route* khusus di Next.js: `GET /api/keep-alive`.
2. Di dalam *route* tersebut, lakukan *query* super ringan ke Supabase (misal: `SELECT id FROM site_settings LIMIT 1`).
3. Lindungi opsional dengan *query parameter* atau *header secret* (misal: `?secret=KODE_RAHASIA`).
4. Daftarkan URL `https://domainkamu.or.id/api/keep-alive?secret=KODE_RAHASIA` di layanan gratis **cron-job.org** dengan jadwal eksekusi **setiap 3 hari sekali**.

---

## 8. Kebutuhan Non-Fungsional (NFR)

1. **SEO & Social Sharing:** Menggunakan *Metadata API* Next.js secara dinamis pada halaman `/karya/[slug]` dan `/kabar/[slug]` agar ketika tautan dibagikan ke WhatsApp atau media sosial, judul, deskripsi singkat, dan *thumbnail* otomatis muncul.
2. **Responsivitas:** Tampilan optimal di layar smartphone (360px+), tablet, hingga desktop lebar (1440px+).
3. **Performa:** Memanfaatkan komponen `next/image` (atau optimasi URL Cloudinary) dan *lazy loading* untuk galeri dokumentasi agar hemat kuota pengguna.
4. **Identitas Visual:** Skema warna mengacu pada identitas IPNU-IPPNU (dominan hijau zamrud/emerald, aksen kuning emas/amber, dan latar bersih putih/abu-abu lembut).

---

## 9. Tahapan Pengembangan (Roadmap)

* **Fase 1: Setup Proyek & Infrastruktur**
  * Inisialisasi Next.js + Tailwind CSS + shadcn/ui + Lucide React.
  * Pembuatan akun & konfigurasi Supabase (tabel + RLS) serta Cloudinary.
  * Pembuatan komponen global: *Floating Navbar* (Desktop), *Top Circular Logo* & *Bottom Nav* (Mobile), serta *Footer* dengan fitur *smooth scroll* Contact.
* **Fase 2: Halaman Publik Statis & Interaktif**
  * Membangun 7 *section* di halaman Home (termasuk komponen interaktif Kalender Kegiatan dan modal Galeri Dokumentasi).
  * Membangun halaman Tentang Kami, daftar & detail Karya (beserta filter kategori), serta daftar & detail Kabar.
* **Fase 3: Admin Panel & Integrasi CRUD**
  * Implementasi Login Admin (Supabase Auth) & proteksi rute.
  * Pembuatan Dashboard dan seluruh form CRUD (termasuk *Rich Text Editor* dan integrasi upload gambar ke Cloudinary).
* **Fase 4: Optimasi, Keep-Alive & Testing**
  * Implementasi `/api/keep-alive` dan pengujian query.
  * Penambahan *Dynamic Metadata* (SEO/Open Graph) untuk Karya & Kabar.
  * Pengujian responsivitas di perangkat mobile & desktop.
* **Fase 5: Deployment & Custom Domain**
  * Push kode ke GitHub dan *deploy* ke Vercel.
  * Pembelian domain (`.or.id` / `.my.id`) dan konfigurasi DNS ke Vercel.
  * Pendaftaran *endpoint* `/api/keep-alive` ke **cron-job.org**.