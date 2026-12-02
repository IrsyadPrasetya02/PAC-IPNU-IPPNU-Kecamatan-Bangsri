"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Feather, Newspaper, Phone } from "lucide-react";
import { BrandLogos } from "./brand-logos";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", mobileLabel: "Home", href: "/", icon: Home },
  { label: "Tentang Kami", mobileLabel: "Tentang", href: "/tentang-kami", icon: Users },
  { label: "Karya", mobileLabel: "Karya", href: "/karya", icon: Feather },
  { label: "Kabar", mobileLabel: "Kabar", href: "/kabar", icon: Newspaper },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function scrollToFooterContact() {
  const footer = document.getElementById("footer-contact");
  if (footer) {
    footer.scrollIntoView({ behavior: "smooth" });
  }
}

/**
 * Navigasi Global Responsif sesuai PRD Bagian 3.1 & 3.2:
 * - Desktop (>= 768px): Floating Pill Navbar di bagian atas tengah layar
 *   (Logo IPNU + IPPNU di sisi kiri, 5 menu utama di tengah).
 * - Mobile (< 768px):
 *   1. Bagian Atas: Floating Badge bundar/kapsul hanya berisi pasangan Logo IPNU + IPPNU.
 *   2. Bagian Bawah: Floating Bottom Navigation Bar berisi 5 menu utama + ikon Lucide.
 */
export function PublicNavbar() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (pathname !== "/") {
      delete root.dataset.topHero;
      return;
    }

    const syncTopHero = () => {
      if (window.scrollY <= 180) {
        root.dataset.topHero = "true";
      } else {
        delete root.dataset.topHero;
      }
    };

    syncTopHero();
    window.addEventListener("scroll", syncTopHero, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncTopHero);
      delete root.dataset.topHero;
    };
  }, [pathname]);

  return (
    <>
      {/* ==================== DESKTOP FLOATING PILL NAVBAR (>= 768px) ==================== */}
      <header className="hidden md:flex fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2.5rem)] max-w-[75rem] justify-center pointer-events-none">
        <nav
          aria-label="Navigasi Utama Desktop"
          className="pointer-events-auto w-full rounded-full bg-white/92 backdrop-blur-md border border-line shadow-[var(--shadow-float)] px-5 py-2.5 grid grid-cols-[1fr_auto_1fr] items-center"
        >
          {/* Sisi Kiri: Pasangan Logo IPNU (Kiri) + IPPNU (Kanan) */}
          <Link
            href="/"
            aria-label="Beranda PAC IPNU IPPNU Kecamatan Bangsri"
            className="group justify-self-start rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
          >
            <BrandLogos size={36} />
          </Link>

          {/* Sisi Tengah: 5 Menu Utama */}
          <div className="flex items-center gap-1 justify-self-center">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm transition-all duration-200",
                    active
                      ? "bg-emerald-800 text-white font-bold shadow-xs"
                      : "text-ink-muted font-semibold hover:text-forest-950 hover:bg-canvas"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Item ke-5: Contact -> Smooth Scroll ke Footer */}
            <button
              type="button"
              onClick={scrollToFooterContact}
              className="px-4 py-2 rounded-full text-sm font-semibold text-ink-muted hover:text-forest-950 hover:bg-canvas transition-all duration-200 cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Penyeimbang grid kanan agar 5 menu tetap tepat di tengah */}
          <div aria-hidden="true" />
        </nav>
      </header>

      {/* ==================== MOBILE TOP FLOATING LOGO BADGE (< 768px) ==================== */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <Link
          href="/"
          aria-label="Beranda PAC IPNU IPPNU Kecamatan Bangsri"
          className="group rounded-full bg-white/92 backdrop-blur-md border border-line shadow-[var(--shadow-float)] px-2.5 py-1.5 flex items-center active:scale-95 transition-transform"
        >
          <BrandLogos size={28} className="gap-1.5" />
        </Link>
      </div>

      {/* ==================== MOBILE FLOATING BOTTOM NAVIGATION BAR (< 768px) ==================== */}
      <nav
        aria-label="Navigasi Utama Mobile"
        className="md:hidden fixed bottom-3.5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-[25rem]"
      >
        <div className="rounded-full bg-white/94 backdrop-blur-xl border border-line shadow-[var(--shadow-float)] p-1.5 grid grid-cols-5 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center py-2 rounded-full transition-all duration-200",
                  active
                    ? "bg-emerald-800 text-gold-400 shadow-xs"
                    : "text-ink-muted hover:text-forest-950"
                )}
              >
                <Icon className="w-4 h-4 mb-0.5" strokeWidth={2.2} />
                <span className="text-[10px] font-bold leading-none">
                  {item.mobileLabel}
                </span>
              </Link>
            );
          })}

          {/* Item ke-5 Mobile: Contact -> Smooth Scroll ke Footer */}
          <button
            type="button"
            onClick={scrollToFooterContact}
            className="flex flex-col items-center justify-center py-2 rounded-full text-ink-muted hover:text-forest-950 active:bg-emerald-800/10 transition-all duration-200 cursor-pointer"
          >
            <Phone className="w-4 h-4 mb-0.5" strokeWidth={2.2} />
            <span className="text-[10px] font-bold leading-none">Contact</span>
          </button>
        </div>
      </nav>
    </>
  );
}

/**
 * Fallback statis ringan untuk boundary Suspense di Next.js 16 (cacheComponents).
 */
export function PublicNavbarFallback() {
  return (
    <>
      <header className="hidden md:flex fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2.5rem)] max-w-[75rem] justify-center pointer-events-none">
        <div className="w-full rounded-full bg-white/92 backdrop-blur-md border border-line shadow-[var(--shadow-float)] px-5 py-2.5 grid grid-cols-[1fr_auto_1fr] items-center">
          <div className="justify-self-start pr-2">
            <BrandLogos size={36} />
          </div>
          <div className="flex items-center gap-1 justify-self-center">
            {NAV_ITEMS.map((item) => (
              <span
                key={item.href}
                className="px-4 py-2 rounded-full text-sm font-semibold text-ink-muted"
              >
                {item.label}
              </span>
            ))}
            <span className="px-4 py-2 rounded-full text-sm font-semibold text-ink-muted">
              Contact
            </span>
          </div>
          <div aria-hidden="true" />
        </div>
      </header>
      <div className="md:hidden fixed top-4 left-4 z-50">
        <div className="rounded-full bg-white/92 backdrop-blur-md border border-line shadow-[var(--shadow-float)] px-2.5 py-1.5 flex items-center">
          <BrandLogos size={28} className="gap-1.5" />
        </div>
      </div>
    </>
  );
}

