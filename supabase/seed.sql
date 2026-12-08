-- ============================================================================
-- DATA CONTOH AWAL (SEED DATA) — PAC IPNU IPPNU KECAMATAN BANGSRI
-- Jalankan opsional di Supabase -> SQL Editor apabila Anda ingin data contoh
-- di halaman depan masuk ke database agar bisa di-edit / dihapus lewat /admin.
-- ============================================================================

-- 1. Kalender Kegiatan (4 Agenda Contoh)
INSERT INTO public.kegiatan (judul, slug, tanggal, waktu, lokasi, deskripsi)
SELECT * FROM (
  VALUES
    (
      'Ngaji Literasi & Bedah Buku Pelajar',
      'ngaji-literasi-dan-bedah-buku-pelajar',
      '2026-12-05'::date,
      '15.30 - 17.30 WIB',
      'Gedung MWC NU Bangsri, Jepara',
      'Forum diskusi santai membahas teknik menulis opini, esai populer, dan jurnalisme pelajar bagi kader ranting dan komisariat se-Kecamatan Bangsri.'
    ),
    (
      'MAKESTA Raya Zona Utara',
      'makesta-raya-zona-utara',
      '2026-12-12'::date,
      '08.00 WIB - Selesai',
      'MI Matholiul Huda Bangsri, Jepara',
      'Masa Kesetiaan Anggota (MAKESTA) sebagai gerbang awal pengkaderan resmi IPNU IPPNU dengan materi Aswaja, Ke-NU-an, Organisasi, dan Kepemimpinan Pelajar.'
    ),
    (
      'Rapat Kerja & Evaluasi Program Triwulan',
      'rapat-kerja-dan-evaluasi-program-triwulan',
      '2026-12-19'::date,
      '19.30 - 21.30 WIB',
      'Sekretariat PAC Bangsri',
      'Konsolidasi seluruh departemen, lembaga, dan badan semi otonom untuk menyelaraskan agenda semester depan serta laporan progres ranting.'
    ),
    (
      'Bakti Sosial & Aksi Peduli Lingkungan',
      'bakti-sosial-dan-aksi-peduli-lingkungan',
      '2026-12-27'::date,
      '06.30 - 10.00 WIB',
      'Alun-Alun Kecamatan Bangsri',
      'Gerakan bersih lingkungan dan santunan sosial hasil kolaborasi kader IPNU IPPNU bersama masyarakat Kecamatan Bangsri.'
    )
) AS v(judul, slug, tanggal, waktu, lokasi, deskripsi)
WHERE NOT EXISTS (
  SELECT 1 FROM public.kegiatan k WHERE k.judul = v.judul AND k.tanggal = v.tanggal
);

-- 2. Album Dokumentasi Kegiatan (4 Album Contoh)
INSERT INTO public.dokumentasi (nama_kegiatan, tanggal_kegiatan, deskripsi, cover_url, foto_urls)
SELECT * FROM (
  VALUES
    (
      'Pelantikan & Raker PAC',
      '2026-11-14'::date,
      'Gedung MWC NU Bangsri.',
      '/images/hero-kegiatan.webp',
      '["/images/hero-kegiatan.webp", "/images/upgrading-pleno.webp", "/images/sinergi-kader.webp"]'::jsonb
    ),
    (
      'Makesta Raya Zona Utara',
      '2026-12-12'::date,
      'Kaderisasi pelajar se-Bangsri.',
      '/images/sinergi-kader.webp',
      '["/images/sinergi-kader.webp", "/images/hero-kegiatan.webp", "/images/diklatama.webp"]'::jsonb
    ),
    (
      'Latihan Kader Muda',
      '2026-10-28'::date,
      'Penguatan kepemimpinan kader.',
      '/images/diklatama.webp',
      '["/images/diklatama.webp", "/images/upgrading-pleno.webp", "/images/sinergi-kader.webp"]'::jsonb
    ),
    (
      'Upgrading Pleno & Diklatama',
      '2026-10-22'::date,
      'Gedung MWC NU Bangsri.',
      '/images/upgrading-pleno.webp',
      '["/images/upgrading-pleno.webp", "/images/diklatama.webp", "/images/hero-kegiatan.webp"]'::jsonb
    )
) AS v(nama_kegiatan, tanggal_kegiatan, deskripsi, cover_url, foto_urls)
WHERE NOT EXISTS (
  SELECT 1 FROM public.dokumentasi d WHERE d.nama_kegiatan = v.nama_kegiatan
);

-- 3. Karya Kader (5 Naskah Contoh)
INSERT INTO public.karya (judul, slug, penulis, kategori, thumbnail_url, isi_konten, is_published, created_at)
VALUES
  (
    'Menjaga Nalar Kritis Pelajar di Tengah Arus Algoritma',
    'menjaga-nalar-kritis-pelajar-di-tengah-arus-algoritma',
    'Ahmad Fauzi',
    'Opini',
    '/images/hero-kegiatan.webp',
    '<p>Bagaimana pelajar NU memanfaatkan ruang digital tanpa kehilangan kedalaman refleksi dan adab bermedia di era informasi cepat.</p><p>Tradisi literasi yang dihidupkan melalui ruang Karya PAC IPNU IPPNU Kecamatan Bangsri menjadi wadah penting untuk menata gagasan, menguji argumen, dan menjaga adab intelektual.</p>',
    true,
    '2026-11-25T09:00:00Z'
  ),
  (
    'Jejak Sunyi Literasi di Surau-Surau Pinggiran Bangsri',
    'jejak-sunyi-literasi-di-surau-surau-pinggiran-bangsri',
    'Naila Rahmawati',
    'Esai',
    '/images/diklatama.webp',
    '<p>Catatan personal tentang tradisi mengaji kitab kuning yang berkelindan dengan semangat menulis modern di kalangan pelajar desa.</p><p>Ketika tradisi halaqah dipertemukan dengan keterampilan menulis populer, lahir karya yang jujur dan dekat dengan masyarakat.</p>',
    true,
    '2026-11-20T09:00:00Z'
  ),
  (
    'Panduan Praktis Manajemen Arsip Digital untuk Ranting',
    'panduan-praktis-manajemen-arsip-digital-untuk-ranting',
    'Bagus Pratama',
    'Artikel',
    '/images/sinergi-kader.webp',
    '<p>Langkah sistematis menata administrasi surat-menyurat dan dokumentasi kegiatan agar rapi dan mudah dicari saat pergantian masa khidmah.</p>',
    true,
    '2026-11-15T09:00:00Z'
  ),
  (
    'Catatan Pinggir: Kopi, Rapat Malam, dan Semangat Khidmah',
    'catatan-pinggir-kopi-rapat-malam-dan-semangat-khidmah',
    'M. Syarifudin',
    'Kolom',
    '/images/upgrading-pleno.webp',
    '<p>Refleksi ringan di balik layar persiapan kegiatan pelajar yang sering kali tidak terlihat di panggung utama namun menempa kepemimpinan kader.</p>',
    true,
    '2026-11-10T09:00:00Z'
  ),
  (
    'Resensi: Merawat Tradisi Intelektual Pesantren Modern',
    'resensi-merawat-tradisi-intelektual-pesantren-modern',
    'Dewi Lestari',
    'Resensi',
    '/images/hero-kegiatan.webp',
    '<p>Ulasan kritis terhadap buku terbaru yang membedah relevansi nilai pesantren di era pendidikan abad ke-21.</p>',
    true,
    '2026-11-04T09:00:00Z'
  )
ON CONFLICT (slug) DO NOTHING;

-- 4. Kabar Berita (3 Berita Contoh)
INSERT INTO public.kabar (judul, slug, thumbnail_url, isi_berita, is_published, created_at)
VALUES
  (
    'PAC IPNU IPPNU Bangsri Luncurkan Portal Digital & Ruang Literasi',
    'pac-ipnu-ippnu-bangsri-luncurkan-portal-digital',
    '/images/hero-kegiatan.webp',
    '<p>Transformasi digital untuk mempermudah akses jadwal kegiatan, dokumentasi, dan publikasi karya kader pelajar NU se-Kecamatan Bangsri.</p>',
    true,
    '2026-11-29T10:00:00Z'
  ),
  (
    'Ratusan Pelajar Ikuti Penguatan Kaderisasi & Diklatama Bangsri',
    'ratusan-pelajar-ikuti-penguatan-kaderisasi-diklatama-bangsri',
    '/images/diklatama.webp',
    '<p>Momentum penguatan komitmen kebangsaan dan semangat belajar bagi seluruh ranting dan komisariat di Kecamatan Bangsri.</p>',
    true,
    '2026-10-22T10:00:00Z'
  ),
  (
    'Sinergi Ranting: Persiapan Makesta Serentak Akhir Tahun',
    'sinergi-ranting-persiapan-makesta-serentak-akhir-tahun',
    '/images/sinergi-kader.webp',
    '<p>Tim kaderisasi PAC menggelar rapat koordinasi teknis bersama pimpinan ranting se-Kecamatan Bangsri guna mematangkan kurikulum Makesta.</p>',
    true,
    '2026-10-12T10:00:00Z'
  )
ON CONFLICT (slug) DO NOTHING;

