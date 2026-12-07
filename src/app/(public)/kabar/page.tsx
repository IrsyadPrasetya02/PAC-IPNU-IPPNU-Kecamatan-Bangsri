import type { Metadata } from "next";
import { getAllKabar } from "@/lib/data/public";
import { KabarCatalog } from "@/components/kabar/kabar-catalog";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Kabar Terbaru",
  description:
    "Warta, liputan kegiatan, dan berita terbaru PAC IPNU IPPNU Kecamatan Bangsri.",
  alternates: { canonical: "/kabar" },
  openGraph: {
    title: `Kabar Terbaru | ${SITE_NAME}`,
    description:
      "Warta, liputan kegiatan, dan berita terbaru PAC IPNU IPPNU Kecamatan Bangsri.",
    url: "/kabar",
    siteName: SITE_NAME,
    locale: "id_ID",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `Kabar Terbaru ${SITE_NAME}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Kabar Terbaru | ${SITE_NAME}`,
    description:
      "Warta, liputan kegiatan, dan berita terbaru PAC IPNU IPPNU Kecamatan Bangsri.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function KabarPage() {
  const items = await getAllKabar();

  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24">
      <section className="max-w-[75rem] mx-auto px-4 sm:px-6 lg:px-0">
        <KabarCatalog items={items} />
      </section>
    </div>
  );
}
