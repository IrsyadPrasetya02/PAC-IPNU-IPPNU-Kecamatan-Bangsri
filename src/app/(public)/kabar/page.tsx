import type { Metadata } from "next";
import { getAllKabar } from "@/lib/data/public";
import { KabarCatalog } from "@/components/kabar/kabar-catalog";

export const metadata: Metadata = {
  title: "Kabar Terbaru",
  description:
    "Warta, liputan kegiatan, dan berita terbaru PAC IPNU IPPNU Kecamatan Bangsri.",
};

export default async function KabarPage() {
  const items = await getAllKabar();

  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24">
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-0">
        <KabarCatalog items={items} />
      </section>
    </div>
  );
}
