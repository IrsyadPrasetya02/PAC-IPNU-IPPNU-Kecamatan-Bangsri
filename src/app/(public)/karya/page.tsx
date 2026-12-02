import type { Metadata } from "next";
import { getAllKarya } from "@/lib/data/public";
import { KaryaCatalog } from "@/components/karya/karya-catalog";

export const metadata: Metadata = {
  title: "Karya Kader",
  description:
    "Ruang literasi kader PAC IPNU IPPNU Kecamatan Bangsri: Opini, Esai, Artikel, Kolom, dan Resensi.",
};

export default async function KaryaPage() {
  const items = await getAllKarya();

  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24">
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-0">
        <KaryaCatalog items={items} />
      </section>
    </div>
  );
}
