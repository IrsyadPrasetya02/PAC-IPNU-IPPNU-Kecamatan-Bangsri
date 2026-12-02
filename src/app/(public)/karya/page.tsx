import type { Metadata } from "next";
import { SectionHeader } from "@/components/layout/section-header";

export const metadata: Metadata = {
  title: "Karya Kader",
};

export default function KaryaPage() {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-0 pt-24 md:pt-32 pb-16 md:pb-24 space-y-4">
      <SectionHeader word1="Karya" word2="Kader" highlightOn="first" />
      <p className="text-sm sm:text-base text-ink-muted max-w-2xl">
        Kumpulan gagasan, refleksi, dan telaah kritis kader dalam kategori Opini, Esai, Artikel, Kolom, dan Resensi.
      </p>
    </section>
  );
}

