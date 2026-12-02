import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { KaryaCard } from "@/components/cards/karya-card";
import { buttonVariants } from "@/components/ui/button";
import type { Karya } from "@/types/database";
import { cn } from "@/lib/utils";

interface KaryaPreviewSectionProps {
  items: Karya[];
}

/**
 * SECTION 06: Karya Preview (Centered Header + 3 Kartu Karya + Tombol Lihat Karya Lainnya)
 * Sesuai PRD Bagian 4.1.6 & Rancangan FigCraft
 */
export function KaryaPreviewSection({ items }: KaryaPreviewSectionProps) {
  return (
    <section className="max-w-[75rem] mx-auto px-4 sm:px-6 lg:px-0 space-y-7">
      <div className="text-center space-y-2.5">
        <SectionHeader word1="Karya" align="center" />
        <p className="text-xs sm:text-sm text-ink-muted max-w-xl mx-auto">
          Gagasan, opini, esai, dan ruang literasi kritis kader pelajar NU
          Kecamatan Bangsri.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {items.map((item) => (
          <KaryaCard key={item.id} item={item} />
        ))}
      </div>

      <div className="flex justify-center pt-1">
        <Link
          href="/karya"
          className={cn(buttonVariants({ variant: "emerald" }), "text-xs sm:text-[0.8125rem]")}
        >
          <span>Lihat Karya Lainnya</span>
          <ArrowRight className="w-4 h-4 text-gold-400" />
        </Link>
      </div>
    </section>
  );
}

