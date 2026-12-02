import { getSiteSettings } from "@/lib/supabase/server";
import {
  getDokumentasiList,
  getKegiatanList,
  getLatestKabar,
  getLatestKarya,
} from "@/lib/data/public";
import { HeroSection } from "@/components/home/hero-section";
import { TentangSection } from "@/components/home/tentang-section";
import { VisiMisiSection } from "@/components/home/visi-misi-section";
import { KalenderSection } from "@/components/home/kalender-section";
import { DokumentasiSection } from "@/components/home/dokumentasi-section";
import { KaryaPreviewSection } from "@/components/home/karya-preview-section";
import { KabarPreviewSection } from "@/components/home/kabar-preview-section";

/**
 * Halaman Home (/) — 7 Section Berurutan sesuai PRD Bagian 4.1:
 * 1. Hero Banner
 * 2. Tentang PAC IPNU IPPNU Kecamatan Bangsri (+ Layered 3-Photo Visuals)
 * 3. Visi & Misi
 * 4. Kalender Kegiatan (Interaktif)
 * 5. Dokumentasi (Auto-Scroll + Lightbox Modal)
 * 6. Karya (Preview)
 * 7. Kabar (Preview)
 */
export default async function HomePage() {
  // Parallel fetching seluruh data halaman Home (eliminasi waterfall)
  const [settings, kegiatanList, dokumentasiList, latestKarya, latestKabar] =
    await Promise.all([
      getSiteSettings(),
      getKegiatanList(),
      getDokumentasiList(),
      getLatestKarya(3),
      getLatestKabar(3),
    ]);

  return (
    <div>
      {/* 1. Hero Banner */}
      <HeroSection heroImageUrl={settings.hero_image_url} />

      <div className="space-y-16 md:space-y-20 pt-14 md:pt-20 pb-16 md:pb-24">
        {/* 2. Tentang Kami & 3. Visi Misi */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-0 space-y-10 md:space-y-12">
          <TentangSection tentangKami={settings.tentang_kami} />
          <VisiMisiSection visi={settings.visi} misi={settings.misi} />
        </section>

        {/* 4. Kalender Kegiatan (Interaktif) */}
        <KalenderSection kegiatanList={kegiatanList} />

        {/* 5. Dokumentasi Kegiatan (Auto-Scroll + Lightbox Modal) */}
        <DokumentasiSection albums={dokumentasiList} />

        {/* 6. Karya Terbaru (Preview) */}
        <KaryaPreviewSection items={latestKarya} />

        {/* 7. Kabar Terbaru (Preview) */}
        <KabarPreviewSection items={latestKabar} />
      </div>
    </div>
  );
}
