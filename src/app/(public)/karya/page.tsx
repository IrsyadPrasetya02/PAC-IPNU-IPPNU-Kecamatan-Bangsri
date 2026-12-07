import type { Metadata } from "next";
import { getAllKarya } from "@/lib/data/public";
import { KaryaCatalog } from "@/components/karya/karya-catalog";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Karya Kader",
  description:
    "Ruang literasi kader PAC IPNU IPPNU Kecamatan Bangsri: Opini, Esai, Artikel, Kolom, dan Resensi.",
  alternates: { canonical: "/karya" },
  openGraph: {
    title: `Karya Kader | ${SITE_NAME}`,
    description:
      "Ruang literasi kader PAC IPNU IPPNU Kecamatan Bangsri: Opini, Esai, Artikel, Kolom, dan Resensi.",
    url: "/karya",
    siteName: SITE_NAME,
    locale: "id_ID",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `Karya Kader ${SITE_NAME}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Karya Kader | ${SITE_NAME}`,
    description:
      "Ruang literasi kader PAC IPNU IPPNU Kecamatan Bangsri: Opini, Esai, Artikel, Kolom, dan Resensi.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function KaryaPage() {
  const items = await getAllKarya();

  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24">
      <section className="max-w-[75rem] mx-auto px-4 sm:px-6 lg:px-0">
        <KaryaCatalog items={items} />
      </section>
    </div>
  );
}
