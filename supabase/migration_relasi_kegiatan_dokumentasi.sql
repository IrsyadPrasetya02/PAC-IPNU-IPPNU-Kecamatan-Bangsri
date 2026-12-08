-- ============================================================================
-- MIGRASI RELASI KEGIATAN <-> DOKUMENTASI KEGIATAN
-- Jalankan 1x di Supabase -> SQL Editor -> Run
-- Aman dijalankan ulang (idempotent) pada database yang sudah memiliki data.
-- ============================================================================

-- 1. Tambahkan kolom slug pada tabel kegiatan
ALTER TABLE public.kegiatan
  ADD COLUMN IF NOT EXISTS slug TEXT;

-- Isi otomatis slug untuk baris kegiatan yang sudah ada
UPDATE public.kegiatan
SET slug = regexp_replace(
  lower(regexp_replace(judul, '[^a-zA-Z0-9\s-]', '', 'g')),
  '[\s_-]+',
  '-',
  'g'
) || '-' || substr(id::text, 1, 6)
WHERE slug IS NULL OR slug = '';

CREATE UNIQUE INDEX IF NOT EXISTS idx_kegiatan_slug_unique ON public.kegiatan (slug);

-- 2. Tambahkan foreign key kegiatan_id pada tabel dokumentasi
ALTER TABLE public.dokumentasi
  ADD COLUMN IF NOT EXISTS kegiatan_id UUID REFERENCES public.kegiatan(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_dokumentasi_kegiatan_id ON public.dokumentasi (kegiatan_id);

-- 3. Hubungkan otomatis album dokumentasi yang nama atau tanggalnya cocok dengan kegiatan
UPDATE public.dokumentasi d
SET kegiatan_id = k.id
FROM public.kegiatan k
WHERE d.kegiatan_id IS NULL
  AND (
    lower(trim(d.nama_kegiatan)) = lower(trim(k.judul))
    OR (d.tanggal_kegiatan IS NOT NULL AND d.tanggal_kegiatan = k.tanggal)
  );

-- 4. Pastikan bagi album dokumentasi yang belum punya pasangan di tabel kegiatan,
--    dibuatkan entri kegiatan pasangannya secara otomatis agar semua terelasi utuh
DO $$
DECLARE
  rec RECORD;
  new_keg_id UUID;
  gen_slug TEXT;
BEGIN
  FOR rec IN
    SELECT * FROM public.dokumentasi WHERE kegiatan_id IS NULL
  LOOP
    gen_slug := regexp_replace(
      lower(regexp_replace(rec.nama_kegiatan, '[^a-zA-Z0-9\s-]', '', 'g')),
      '[\s_-]+',
      '-',
      'g'
    ) || '-' || substr(rec.id::text, 1, 6);

    INSERT INTO public.kegiatan (judul, slug, tanggal, waktu, lokasi, deskripsi)
    VALUES (
      rec.nama_kegiatan,
      gen_slug,
      COALESCE(rec.tanggal_kegiatan, CURRENT_DATE),
      'Selesai Terlaksana',
      COALESCE(NULLIF(rec.deskripsi, ''), 'Kecamatan Bangsri, Jepara'),
      COALESCE(NULLIF(rec.deskripsi, ''), 'Dokumentasi pelaksanaan kegiatan ' || rec.nama_kegiatan || ' PAC IPNU IPPNU Kecamatan Bangsri.')
    )
    RETURNING id INTO new_keg_id;

    UPDATE public.dokumentasi
    SET kegiatan_id = new_keg_id
    WHERE id = rec.id;
  END LOOP;
END $$;

