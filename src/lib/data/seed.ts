import type { Dokumentasi, Kabar, Karya, Kegiatan } from "@/types/database";

export const SEED_KEGIATAN: Kegiatan[] = [
  {
    id: "keg-1",
    judul: "Ngaji Literasi & Bedah Buku Pelajar",
    slug: "ngaji-literasi-dan-bedah-buku-pelajar",
    tanggal: "2026-12-05",
    waktu: "15.30 - 17.30 WIB",
    lokasi: "Gedung MWC NU Bangsri, Jepara",
    deskripsi:
      "Forum diskusi santai membahas teknik menulis opini, esai populer, dan jurnalisme pelajar bagi kader ranting dan komisariat se-Kecamatan Bangsri.",
    created_at: "2026-11-20T08:00:00Z",
  },
  {
    id: "keg-2",
    judul: "MAKESTA Raya Zona Utara",
    slug: "makesta-raya-zona-utara",
    tanggal: "2026-12-12",
    waktu: "08.00 WIB - Selesai",
    lokasi: "MI Matholiul Huda Bangsri, Jepara",
    deskripsi:
      "Masa Kesetiaan Anggota (MAKESTA) sebagai gerbang awal pengkaderan resmi IPNU IPPNU dengan materi Aswaja, Ke-NU-an, Organisasi, dan Kepemimpinan Pelajar.",
    created_at: "2026-11-22T08:00:00Z",
  },
  {
    id: "keg-3",
    judul: "Rapat Kerja & Evaluasi Program Triwulan",
    slug: "rapat-kerja-dan-evaluasi-program-triwulan",
    tanggal: "2026-12-19",
    waktu: "19.30 - 21.30 WIB",
    lokasi: "Sekretariat PAC Bangsri",
    deskripsi:
      "Konsolidasi seluruh departemen, lembaga, dan badan semi otonom untuk menyelaraskan agenda semester depan serta laporan progres ranting.",
    created_at: "2026-11-24T08:00:00Z",
  },
  {
    id: "keg-4",
    judul: "Bakti Sosial & Aksi Peduli Lingkungan",
    slug: "bakti-sosial-dan-aksi-peduli-lingkungan",
    tanggal: "2026-12-27",
    waktu: "06.30 - 10.00 WIB",
    lokasi: "Alun-Alun Kecamatan Bangsri",
    deskripsi:
      "Gerakan bersih lingkungan dan santunan sosial hasil kolaborasi kader IPNU IPPNU bersama masyarakat Kecamatan Bangsri.",
    created_at: "2026-11-26T08:00:00Z",
  },
];

export const SEED_DOKUMENTASI: Dokumentasi[] = [
  {
    id: "dok-1",
    kegiatan_id: "keg-3",
    nama_kegiatan: "Pelantikan & Raker PAC",
    tanggal_kegiatan: "2026-11-14",
    deskripsi: "Gedung MWC NU Bangsri.",
    cover_url: "/images/hero-kegiatan.webp",
    foto_urls: [
      "/images/hero-kegiatan.webp",
      "/images/upgrading-pleno.webp",
      "/images/sinergi-kader.webp",
    ],
    created_at: "2026-11-15T08:00:00Z",
  },
  {
    id: "dok-2",
    kegiatan_id: "keg-2",
    nama_kegiatan: "Makesta Raya Zona Utara",
    tanggal_kegiatan: "2026-12-12",
    deskripsi: "Kaderisasi pelajar se-Bangsri.",
    cover_url: "/images/sinergi-kader.webp",
    foto_urls: [
      "/images/sinergi-kader.webp",
      "/images/hero-kegiatan.webp",
      "/images/diklatama.webp",
    ],
    created_at: "2026-11-28T08:00:00Z",
  },
  {
    id: "dok-3",
    kegiatan_id: "keg-1",
    nama_kegiatan: "Latihan Kader Muda",
    tanggal_kegiatan: "2026-10-28",
    deskripsi: "Penguatan kepemimpinan kader.",
    cover_url: "/images/diklatama.webp",
    foto_urls: [
      "/images/diklatama.webp",
      "/images/upgrading-pleno.webp",
      "/images/sinergi-kader.webp",
    ],
    created_at: "2026-10-29T08:00:00Z",
  },
  {
    id: "dok-4",
    kegiatan_id: "keg-4",
    nama_kegiatan: "Upgrading Pleno & Diklatama",
    tanggal_kegiatan: "2026-10-22",
    deskripsi: "Gedung MWC NU Bangsri.",
    cover_url: "/images/upgrading-pleno.webp",
    foto_urls: [
      "/images/upgrading-pleno.webp",
      "/images/diklatama.webp",
      "/images/hero-kegiatan.webp",
    ],
    created_at: "2026-10-23T08:00:00Z",
  },
];

export const SEED_KARYA: Karya[] = [
  {
    id: "kry-1",
    judul: "Menjaga Nalar Kritis Pelajar di Tengah Arus Algoritma",
    slug: "menjaga-nalar-kritis-pelajar-di-tengah-arus-algoritma",
    penulis: "Ahmad Fauzi",
    kategori: "Opini",
    thumbnail_url: "/images/hero-kegiatan.webp",
    isi_konten:
      "<p>Bagaimana pelajar NU memanfaatkan ruang digital tanpa kehilangan kedalaman refleksi dan adab bermedia di era informasi cepat.</p><p>Tradisi literasi yang dihidupkan melalui ruang Karya PAC IPNU IPPNU Kecamatan Bangsri menjadi wadah penting untuk menata gagasan, menguji argumen, dan menjaga adab intelektual.</p>",
    is_published: true,
    created_at: "2026-11-25T09:00:00Z",
    updated_at: "2026-11-25T09:00:00Z",
  },
  {
    id: "kry-2",
    judul: "Jejak Sunyi Literasi di Surau-Surau Pinggiran Bangsri",
    slug: "jejak-sunyi-literasi-di-surau-surau-pinggiran-bangsri",
    penulis: "Naila Rahmawati",
    kategori: "Esai",
    thumbnail_url: "/images/diklatama.webp",
    isi_konten:
      "<p>Catatan personal tentang tradisi mengaji kitab kuning yang berkelindan dengan semangat menulis modern di kalangan pelajar desa.</p><p>Ketika tradisi halaqah dipertemukan dengan keterampilan menulis populer, lahir karya yang jujur dan dekat dengan masyarakat.</p>",
    is_published: true,
    created_at: "2026-11-20T09:00:00Z",
    updated_at: "2026-11-20T09:00:00Z",
  },
  {
    id: "kry-3",
    judul: "Panduan Praktis Manajemen Arsip Digital untuk Ranting",
    slug: "panduan-praktis-manajemen-arsip-digital-untuk-ranting",
    penulis: "Bagus Pratama",
    kategori: "Artikel",
    thumbnail_url: "/images/sinergi-kader.webp",
    isi_konten:
      "<p>Langkah sistematis menata administrasi surat-menyurat dan dokumentasi kegiatan agar rapi dan mudah dicari saat pergantian masa khidmah.</p>",
    is_published: true,
    created_at: "2026-11-15T09:00:00Z",
    updated_at: "2026-11-15T09:00:00Z",
  },
  {
    id: "kry-4",
    judul: "Catatan Pinggir: Kopi, Rapat Malam, dan Semangat Khidmah",
    slug: "catatan-pinggir-kopi-rapat-malam-dan-semangat-khidmah",
    penulis: "M. Syarifudin",
    kategori: "Kolom",
    thumbnail_url: "/images/upgrading-pleno.webp",
    isi_konten:
      "<p>Refleksi ringan di balik layar persiapan kegiatan pelajar yang sering kali tidak terlihat di panggung utama namun menempa kepemimpinan kader.</p>",
    is_published: true,
    created_at: "2026-11-10T09:00:00Z",
    updated_at: "2026-11-10T09:00:00Z",
  },
  {
    id: "kry-5",
    judul: "Resensi: Merawat Tradisi Intelektual Pesantren Modern",
    slug: "resensi-merawat-tradisi-intelektual-pesantren-modern",
    penulis: "Dewi Lestari",
    kategori: "Resensi",
    thumbnail_url: "/images/hero-kegiatan.webp",
    isi_konten:
      "<p>Ulasan kritis terhadap buku terbaru yang membedah relevansi nilai pesantren di era pendidikan abad ke-21.</p>",
    is_published: true,
    created_at: "2026-11-04T09:00:00Z",
    updated_at: "2026-11-04T09:00:00Z",
  },
];

export const SEED_KABAR: Kabar[] = [
  {
    id: "kbr-1",
    judul: "PAC IPNU IPPNU Bangsri Luncurkan Portal Digital & Ruang Literasi",
    slug: "pac-ipnu-ippnu-bangsri-luncurkan-portal-digital",
    thumbnail_url: "/images/hero-kegiatan.webp",
    isi_berita:
      "<p>Transformasi digital untuk mempermudah akses jadwal kegiatan, dokumentasi, dan publikasi karya kader pelajar NU se-Kecamatan Bangsri.</p>",
    is_published: true,
    created_at: "2026-11-29T10:00:00Z",
    updated_at: "2026-11-29T10:00:00Z",
  },
  {
    id: "kbr-2",
    judul: "Ratusan Pelajar Ikuti Penguatan Kaderisasi & Diklatama Bangsri",
    slug: "ratusan-pelajar-ikuti-penguatan-kaderisasi-diklatama-bangsri",
    thumbnail_url: "/images/diklatama.webp",
    isi_berita:
      "<p>Momentum penguatan komitmen kebangsaan dan semangat belajar bagi seluruh ranting dan komisariat di Kecamatan Bangsri.</p>",
    is_published: true,
    created_at: "2026-10-22T10:00:00Z",
    updated_at: "2026-10-22T10:00:00Z",
  },
  {
    id: "kbr-3",
    judul: "Sinergi Ranting: Persiapan Makesta Serentak Akhir Tahun",
    slug: "sinergi-ranting-persiapan-makesta-serentak-akhir-tahun",
    thumbnail_url: "/images/sinergi-kader.webp",
    isi_berita:
      "<p>Tim kaderisasi PAC menggelar rapat koordinasi teknis bersama pimpinan ranting se-Kecamatan Bangsri guna mematangkan kurikulum Makesta.</p>",
    is_published: true,
    created_at: "2026-10-12T10:00:00Z",
    updated_at: "2026-10-12T10:00:00Z",
  },
];

