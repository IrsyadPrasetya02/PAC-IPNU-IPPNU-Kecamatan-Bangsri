import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { KabarCard } from "@/components/cards/kabar-card";
import { buttonVariants } from "@/components/ui/button";
import type { Kabar } from "@/types/database";
import { cn } from "@/lib/utils";

interface KabarPreviewSectionProps {
  items: Kabar[];
}

/**
 * SECTION 07: Kabar Terbaru Preview (Left Header + Tombol Lihat Berita Lainnya + 3 Kartu Kabar)
 * Sesuai PRD Bagian 4.1.7 & Rancangan FigCraft
 */
export function KabarPreviewSection({ items }: KabarPreviewSectionProps) {
  return (
    <section className="max-w-[75rem] mx-auto px-4 sm:px-6 lg:px-0 space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <SectionHeader word1="Kabar" word2="Terbaru" highlightOn="first" />

        <Link
          href="/kabar"
          className={cn(
            buttonVariants({ variant: "emerald" }),
            "self-start sm:self-auto text-xs sm:text-[0.8125rem]"
          )}
        >
          <span>Lihat Berita Lainnya</span>
          <ArrowRight className="w-4 h-4 text-gold-400" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {items.map((item) => (
          <KabarCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

