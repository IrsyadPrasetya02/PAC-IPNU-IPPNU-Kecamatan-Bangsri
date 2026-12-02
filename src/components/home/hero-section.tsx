import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  heroImageUrl?: string | null;
}

/**
 * SECTION 01: Hero Banner (Full-Bleed + 75px Rounded Bottom)
 * Sesuai PRD Bagian 4.1.1 & Rancangan FigCraft
 */
export function HeroSection({ heroImageUrl }: HeroSectionProps) {
  const bgSrc = optimizeCloudinaryUrl(heroImageUrl, { width: 1600 });

  return (
    <section className="relative w-full">
      {/* Pelindung overscroll atas (elastic/bouncy): menyambung warna hijau gelap Hero ke atas y < 0 tanpa mengubah tinggi halaman */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-[100vh] inset-x-0 h-[100vh] bg-[#06211A]"
      />

      <div className="relative w-full min-h-[35rem] sm:min-h-[40rem] lg:min-h-[43.75rem] bg-[#061F19] rounded-b-[2.5rem] sm:rounded-b-[3.625rem] lg:rounded-b-[4.6875rem] overflow-hidden flex items-center justify-center px-5 pt-24 pb-16 sm:pt-28">
        <Image
          src={bgSrc}
          alt="Kegiatan Kader PAC IPNU IPPNU Kecamatan Bangsri"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30 scale-[1.02] pointer-events-none select-none"
        />

        {/* Deep Emerald-Forest Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06221B]/92 via-[#0C4533]/76 to-[#051914]/95 pointer-events-none" />

        {/* Smooth Center Radial Emerald Spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_50%,rgba(25,135,94,0.28)_0%,rgba(13,74,54,0.12)_55%,transparent_100%)] pointer-events-none" />

        {/* Subtle Architectural Dot-Matrix Pattern */}
        <div className="absolute inset-0 hero-dots pointer-events-none" />

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <h1 className="tracking-tight leading-[1.06]">
            <span className="block text-4xl sm:text-6xl lg:text-[4.6875rem] font-extrabold text-white tracking-[-0.03em]">
              PAC IPNU IPPNU
            </span>
            <span
              className="block text-4xl sm:text-6xl lg:text-[4.6875rem] text-gold-400 italic mt-1"
              style={{ fontFamily: "var(--font-serif-italic)" }}
            >
              Kecamatan Bangsri
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-white/85 max-w-xl mx-auto leading-relaxed">
            Wadah kaderisasi, ruang literasi, dan penggerak kolaborasi pelajar
            Nahdlatul Ulama di Kecamatan Bangsri, Jepara.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href="#kalender-section"
              className={cn(buttonVariants({ variant: "heroEmerald", size: "lg" }))}
            >
              <Calendar className="w-4 h-4" />
              <span>Lihat Agenda Terdekat</span>
            </a>
            <Link
              href="/karya"
              className={cn(buttonVariants({ variant: "glass", size: "lg" }))}
            >
              Jelajahi Karya Kader
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

