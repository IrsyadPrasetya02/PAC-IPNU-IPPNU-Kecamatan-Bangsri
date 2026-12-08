-- ============================================================================
-- SCHEMA DATABASE WEBSITE PAC IPNU IPPNU KECAMATAN BANGSRI
-- Database: Supabase PostgreSQL + Row Level Security (RLS)
-- Sesuai PRD Bagian 6
-- ============================================================================

-- Aktifkan ekstensi UUID jika belum aktif
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Fungsi otomatis update kolom updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 1. TABEL: site_settings (Hanya 1 baris data aktif: id = 1)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  tentang_kami TEXT NOT NULL DEFAULT '',
  visi TEXT NOT NULL DEFAULT '',
  misi JSONB NOT NULL DEFAULT '[]'::jsonb,
  hero_image_url TEXT DEFAULT '/images/hero-kegiatan.webp',
  contact_whatsapp TEXT DEFAULT '+62 812-3456-7890 (IPNU) • +62 857-9876-5432 (IPPNU)',
  contact_email TEXT DEFAULT 'pacipnuippnubangsri@gmail.com',
  contact_address TEXT DEFAULT 'Gedung MWC NU Kecamatan Bangsri, Jl. Raya Bangsri - Keling, Kabupaten Jepara, Jawa Tengah 59453',
  social_links JSONB NOT NULL DEFAULT '{"whatsapp": "https://wa.me/6281234567890", "instagram": "https://instagram.com/pacipnuippnubangsri", "youtube": "https://youtube.com", "tiktok": "https://tiktok.com"}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS set_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER set_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 2. TABEL: kegiatan (Kalender Kegiatan Interaktif)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.kegiatan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  judul TEXT NOT NULL,
  slug TEXT UNIQUE,
  tanggal DATE NOT NULL,
  waktu TEXT NOT NULL DEFAULT '08.00 WIB - Selesai',
  lokasi TEXT NOT NULL DEFAULT '',
  deskripsi TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_kegiatan_tanggal ON public.kegiatan (tanggal ASC);
CREATE INDEX IF NOT EXISTS idx_kegiatan_slug ON public.kegiatan (slug);

-- ============================================================================
-- 3. TABEL: dokumentasi (Album Kegiatan — Terelasi dengan kegiatan)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.dokumentasi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kegiatan_id UUID REFERENCES public.kegiatan(id) ON DELETE SET NULL,
  nama_kegiatan TEXT NOT NULL,
  tanggal_kegiatan DATE,
  deskripsi TEXT DEFAULT '',
  cover_url TEXT NOT NULL DEFAULT '',
  foto_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_dokumentasi_tanggal ON public.dokumentasi (tanggal_kegiatan DESC);
CREATE INDEX IF NOT EXISTS idx_dokumentasi_kegiatan_id ON public.dokumentasi (kegiatan_id);

-- ============================================================================
-- 4. TABEL: karya (Ruang Literasi Kader)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.karya (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  judul TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  penulis TEXT NOT NULL,
  kategori TEXT NOT NULL CHECK (kategori IN ('Opini', 'Esai', 'Artikel', 'Kolom', 'Resensi')),
  thumbnail_url TEXT DEFAULT '',
  isi_konten TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_karya_published_created ON public.karya (is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_karya_kategori ON public.karya (kategori);

DROP TRIGGER IF EXISTS set_karya_updated_at ON public.karya;
CREATE TRIGGER set_karya_updated_at
  BEFORE UPDATE ON public.karya
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 5. TABEL: kabar (Berita & Liputan Organisasi)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.kabar (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  judul TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  thumbnail_url TEXT DEFAULT '',
  isi_berita TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_kabar_published_created ON public.kabar (is_published, created_at DESC);

DROP TRIGGER IF EXISTS set_kabar_updated_at ON public.kabar;
CREATE TRIGGER set_kabar_updated_at
  BEFORE UPDATE ON public.kabar
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- KEAMANAN DATABASE: GRANT HAK AKSES & ROW LEVEL SECURITY (RLS) — PRD Bagian 6.2
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.site_settings, public.kegiatan, public.dokumentasi, public.karya, public.kabar TO anon;
GRANT ALL PRIVILEGES ON public.site_settings, public.kegiatan, public.dokumentasi, public.karya, public.kabar TO authenticated;

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kegiatan ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dokumentasi ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.karya ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kabar ENABLE ROW LEVEL SECURITY;

-- Public (anon & authenticated): SELECT
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read kegiatan" ON public.kegiatan;
CREATE POLICY "Public read kegiatan"
  ON public.kegiatan FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read dokumentasi" ON public.dokumentasi;
CREATE POLICY "Public read dokumentasi"
  ON public.dokumentasi FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read published karya" ON public.karya;
CREATE POLICY "Public read published karya"
  ON public.karya FOR SELECT
  TO anon
  USING (is_published = true);

DROP POLICY IF EXISTS "Public read published kabar" ON public.kabar;
CREATE POLICY "Public read published kabar"
  ON public.kabar FOR SELECT
  TO anon
  USING (is_published = true);

-- Admin (authenticated): Full SELECT, INSERT, UPDATE, DELETE pada seluruh tabel
DROP POLICY IF EXISTS "Admin full access site_settings" ON public.site_settings;
CREATE POLICY "Admin full access site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admin full access kegiatan" ON public.kegiatan;
CREATE POLICY "Admin full access kegiatan"
  ON public.kegiatan FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admin full access dokumentasi" ON public.dokumentasi;
CREATE POLICY "Admin full access dokumentasi"
  ON public.dokumentasi FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admin full access karya" ON public.karya;
CREATE POLICY "Admin full access karya"
  ON public.karya FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admin full access kabar" ON public.kabar;
CREATE POLICY "Admin full access kabar"
  ON public.kabar FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- SEED DATA AWAL: site_settings
-- ============================================================================
INSERT INTO public.site_settings (
  id,
  tentang_kami,
  visi,
  misi,
  hero_image_url,
  contact_whatsapp,
  contact_email,
  contact_address,
  social_links
) VALUES (
  1,
  'Pimpinan Anak Cabang Ikatan Pelajar Nahdlatul Ulama dan Ikatan Pelajar Putri Nahdlatul Ulama (PAC IPNU IPPNU) Kecamatan Bangsri merupakan pusat kaderisasi, wadah literasi kader, arsip dokumentasi kegiatan, serta media komunikasi pelajar NU di seluruh ranting dan komisariat se-Kecamatan Bangsri.',
  'Mewujudkan pelajar yang aktif, interaktif dalam berkomunikasi dan berkolaborasi untuk mewujudkan kader militan yang bertanggungjawab.',
  '[
    "Pendampingan kaderisasi yang terstruktur bagi seluruh pelajar di ranting dan komisariat.",
    "Optimalisasi komunikasi yang aktif dan terbuka untuk mendukung kreativitas kader.",
    "Penguatan kualitas kegiatan yang menarik untuk meningkatkan daya tarik pelajar."
  ]'::jsonb,
  '/images/hero-kegiatan.webp',
  '+62 812-3456-7890 (IPNU) • +62 857-9876-5432 (IPPNU)',
  'pacipnuippnubangsri@gmail.com',
  'Kecamatan Bangsri, Jepara, Jawa Tengah',
  '{"whatsapp": "https://wa.me/6281234567890", "instagram": "https://instagram.com/pacipnuippnubangsri", "youtube": "https://youtube.com", "tiktok": "https://tiktok.com"}'::jsonb
) ON CONFLICT (id) DO NOTHING;

