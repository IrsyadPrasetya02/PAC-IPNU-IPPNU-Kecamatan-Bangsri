import type { Metadata } from "next";
import { SectionHeader } from "@/components/layout/section-header";
import { TentangSection } from "@/components/home/tentang-section";
import { VisiMisiSection } from "@/components/home/visi-misi-section";
import { getSiteSettings } from "@/lib/supabase/server";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil, Visi, dan Misi organisasi PAC IPNU IPPNU Kecamatan Bangsri, Kabupaten Jepara.",
  alternates: { canonical: "/tentang-kami" },
  openGraph: {
    title: `Tentang Kami | ${SITE_NAME}`,
    description:
      "Profil, Visi, dan Misi organisasi PAC IPNU IPPNU Kecamatan Bangsri, Kabupaten Jepara.",
    url: "/tentang-kami",
    siteName: SITE_NAME,
    locale: "id_ID",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `Tentang Kami ${SITE_NAME}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Tentang Kami | ${SITE_NAME}`,
    description:
      "Profil, Visi, dan Misi organisasi PAC IPNU IPPNU Kecamatan Bangsri, Kabupaten Jepara.",
    images: [DEFAULT_OG_IMAGE],
  },
};

/**
 * Halaman Tentang Kami (/tentang-kami) — PRD Bagian 4.2
 * Menggunakan tampilan yang sama dengan section Tentang Kami & Visi Misi di Home,
 * namun dengan posisi header "Tentang Kami" terpusat di tengah.
 */
export default async function TentangKamiPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24">
      <section className="max-w-[75rem] mx-auto px-4 sm:px-6 lg:px-0 space-y-10 md:space-y-14">
        {/* Header Terpusat di Tengah */}
        <div className="text-center space-y-3">
          <SectionHeader
            word1="Tentang"
            word2="Kami"
            align="center"
            highlightOn="first"
          />
          <p className="text-xs sm:text-sm text-ink-subtle max-w-xl mx-auto">
            Mengenal lebih dekat gerakan keterpelajaran, kaderisasi, dan ruang
            kolaborasi PAC IPNU IPPNU Kecamatan Bangsri.
          </p>
        </div>

        {/* 2-Column Profil + Layered 3-Photo Orbital Visuals */}
        <TentangSection tentangKami={settings.tentang_kami} showHeader={false} />

        {/* Bento Cards Visi & Misi */}
        <VisiMisiSection visi={settings.visi} misi={settings.misi} />
      </section>
    </div>
  );
}
