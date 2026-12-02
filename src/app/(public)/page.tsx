import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { getSiteSettings } from "@/lib/supabase/server";
import { SectionHeader } from "@/components/layout/section-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  const settings = await getSiteSettings();
  const heroImg = settings.hero_image_url || "/images/hero-kegiatan.webp";

  return (
    <div>
      {/* SECTION 01: Full-Bleed Hero Banner (75px Rounded Bottom) */}
      <section className="relative w-full min-h-[560px] sm:min-h-[640px] lg:min-h-[700px] bg-[#061F19] rounded-b-[40px] sm:rounded-b-[58px] lg:rounded-b-[75px] overflow-hidden flex items-center justify-center px-5 pt-24 pb-16 sm:pt-28">
        <Image
          src={heroImg}
          alt="Kegiatan Kader PAC IPNU IPPNU Kecamatan Bangsri"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30 scale-[1.02] pointer-events-none select-none"
        />

        {/* Deep Emerald-Forest Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06221B]/92 via-[#0C4533]/76 to-[#051914]/95 pointer-events-none" />

        {/* Smooth Center Radial Spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_50%,rgba(25,135,94,0.28)_0%,rgba(13,74,54,0.12)_55%,transparent_100%)] pointer-events-none" />

        {/* Subtle Dot-Matrix Pattern */}
        <div className="absolute inset-0 hero-dots pointer-events-none" />

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <h1 className="tracking-tight leading-[1.06]">
            <span className="block text-4xl sm:text-6xl lg:text-[75px] font-extrabold text-white tracking-[-0.03em]">
              PAC IPNU IPPNU
            </span>
            <span
              className="block text-4xl sm:text-6xl lg:text-[75px] text-gold-400 italic mt-1"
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
              href="#tentang-preview"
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
      </section>

      {/* Preview Section Fondasi Fase 1 (Siap dilanjutkan ke 7 Section penuh di Fase 2) */}
      <section
        id="tentang-preview"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-0 py-16 md:py-24 space-y-6 scroll-mt-24"
      >
        <SectionHeader word1="Tentang" word2="Kami" highlightOn="first" />
        <p className="text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
          {settings.tentang_kami}
        </p>
      </section>
    </div>
  );
}

