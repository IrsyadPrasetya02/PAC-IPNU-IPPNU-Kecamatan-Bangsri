"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { formatTanggalIndo } from "@/lib/format";
import { getDokumentasiHref } from "@/lib/kegiatan-routing";
import type { Dokumentasi } from "@/types/database";
import { cn } from "@/lib/utils";

interface DokumentasiSectionProps {
  albums: Dokumentasi[];
}

/**
 * SECTION 05: Dokumentasi Kegiatan (Auto-Scroll Staggered Showcase + Modal Lightbox)
 * Sesuai PRD Bagian 4.1.5 & Rancangan FigCraft
 */
export function DokumentasiSection({ albums }: DokumentasiSectionProps) {
  const router = useRouter();

  function openKegiatanDetail(album: Dokumentasi) {
    router.push(getDokumentasiHref(album));
  }

  // ====== Carousel center-mode: kartu bergantian menjadi fokus tiap 3 detik ======
  // Duplikasi 2x agar perpindahan antar ujung daftar tetap mulus tanpa "teleport".
  const loopItems = albums.length > 1 ? [...albums, ...albums] : albums;
  const total = loopItems.length;
  const half = Math.floor(total / 2);
  // Tampilkan 5 kartu jika koleksi cukup; jika kurang, 3 kartu agar tidak ada duplikat.
  const visibleRadius = albums.length >= 5 ? 2 : 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragX, setDragX] = useState(0);

  const swipeRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    lockedAxis: "x" | "y" | null;
    didSwipe: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    lockedAxis: null,
    didSwipe: false,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (total <= 1 || paused || isDragging || reduceMotion) return;

    const id = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 2500);

    return () => window.clearInterval(id);
  }, [total, paused, isDragging, reduceMotion]);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (total <= 1) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    swipeRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lockedAxis: null,
      didSwipe: false,
    };
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const state = swipeRef.current;
    if (state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (state.lockedAxis === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        state.lockedAxis = "x";
        state.didSwipe = true;
        setIsDragging(true);
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } else {
        state.lockedAxis = "y";
        return;
      }
    }

    if (state.lockedAxis === "x") {
      setDragX(dx);
    }
  }

  function finishSwipe(e: React.PointerEvent<HTMLDivElement>) {
    const state = swipeRef.current;
    if (state.pointerId !== e.pointerId) return;

    if (state.lockedAxis === "x") {
      const dx = e.clientX - state.startX;
      if (dx < -40) {
        setActiveIndex((i) => (i + 1) % total);
      } else if (dx > 40) {
        setActiveIndex((i) => (i - 1 + total) % total);
      }
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }

    state.pointerId = null;
    state.lockedAxis = null;
    setIsDragging(false);
    setDragX(0);

    if (state.didSwipe) {
      window.setTimeout(() => {
        swipeRef.current.didSwipe = false;
      }, 50);
    }
  }

  return (
    <section id="dokumentasi-section" className="space-y-9 overflow-x-clip">
      {/* Centered Themed Header */}
      <div className="max-w-[75rem] mx-auto px-4 text-center space-y-3">
        <SectionHeader
          word1="Dokumentasi"
          word2="Kegiatan"
          align="center"
          highlightOn="second"
        />
        <p className="text-xs sm:text-sm text-ink-muted max-w-xl mx-auto leading-relaxed">
          Rekam jejak visual kaderisasi, musyawarah, dan aksi pengabdian pelajar
          Nahdlatul Ulama di seluruh ranting dan komisariat se-Kecamatan Bangsri.
        </p>
      </div>

      {/* Center-Mode Carousel: kartu bergantian menuju posisi fokus tiap 2,5 detik */}
      <div
        className="relative group/carousel"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setPaused(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setPaused(false);
        }}
      >
        <div
          className="relative mx-auto h-[22rem] w-full sm:h-[26rem] touch-pan-y select-none [--card-h:20rem] [--card-w:16rem] sm:[--card-h:24rem] sm:[--card-w:19rem]"
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishSwipe}
          onPointerCancel={finishSwipe}
          role="group"
          aria-roledescription="carousel"
          aria-label="Dokumentasi kegiatan"
        >
          {loopItems.map((album, idx) => {
            const offset =
              total > 0 ? ((idx - activeIndex + total + half) % total) - half : 0;
            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= visibleRadius;
            const photoCount = Math.max(1, album.foto_urls?.length || 1);
            const coverSrc = optimizeCloudinaryUrl(album.cover_url, {
              width: 800,
            });
            const dateStr = formatTanggalIndo(album.tanggal_kegiatan, "short");

            return (
              <article
                key={`${album.id}-${idx}`}
                onClick={() => {
                  if (swipeRef.current.didSwipe) {
                    swipeRef.current.didSwipe = false;
                    return;
                  }
                  openKegiatanDetail(album);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openKegiatanDetail(album);
                  }
                }}
                tabIndex={isVisible ? 0 : -1}
                aria-hidden={!isVisible}
                role="button"
                aria-label={`Lihat detail kegiatan ${album.nama_kegiatan}`}
                className={cn(
                  "group absolute left-1/2 top-1/2 w-[var(--card-w)] h-[var(--card-h)] overflow-hidden rounded-xl bg-[#051612] cursor-grab active:cursor-grabbing select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800",
                  isActive
                    ? "shadow-[var(--shadow-elevated)]"
                    : "shadow-[var(--shadow-card)]"
                )}
                style={{
                  transform: `translate(-50%, -50%) translateX(calc(${offset} * (var(--card-w) * 0.94 + 0.3125rem) + ${dragX}px)) scale(${isActive ? 1 : 0.88})`,
                  zIndex: isActive ? 30 : 20 - Math.abs(offset),
                  opacity: isVisible ? (isActive ? 1 : 0.8) : 0,
                  pointerEvents: isVisible ? "auto" : "none",
                  transition:
                    reduceMotion || isDragging
                      ? "none"
                      : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease, box-shadow 700ms ease",
                }}
              >
                <Image
                  src={coverSrc}
                  alt={album.nama_kegiatan}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 260px, 320px"
                  className={cn(
                    "object-cover transition-all duration-700 group-hover:scale-105",
                    isActive
                      ? "opacity-100"
                      : "opacity-90 group-hover:opacity-100"
                  )}
                />

                {/* Subtle Thin Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#04120E]/15 via-transparent to-[#03100D]/45 pointer-events-none" />

                {/* Featured Crosshair Star Detail */}
                {isActive ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-4 w-16 h-16 flex items-center justify-center opacity-60"
                  >
                    <div className="absolute w-full h-px bg-white/40" />
                    <div className="absolute h-full w-px bg-white/40" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  </div>
                ) : null}

                {/* Card Content */}
                <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#061A15]/65 backdrop-blur-xs border text-[0.625rem] font-bold",
                        isActive
                          ? "border-gold-500/45 text-gold-400"
                          : "border-white/30 text-white/90"
                      )}
                    >
                      <Images className="w-3.5 h-3.5" aria-hidden="true" />
                      <span aria-hidden="true">{photoCount}</span>
                      <span className="sr-only">{photoCount} foto kegiatan</span>
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-3 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                    <h3
                      className={cn(
                        "font-semibold text-white leading-[1.14] line-clamp-2",
                        isActive
                          ? "text-xl sm:text-[1.5rem]"
                          : "text-lg sm:text-[1.25rem]"
                      )}
                    >
                      {album.nama_kegiatan}
                    </h3>
                    <span className="shrink-0 text-right text-[0.625rem] font-medium leading-tight text-white/90">
                      {dateStr || "Dokumentasi"}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tombol Next/Prev Dekstop (muncul saat kursor diarahkan ke carousel) */}
        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={() => setActiveIndex((i) => (i - 1 + total) % total)}
              aria-label="Dokumentasi Sebelumnya"
              className="hidden md:flex absolute left-4 lg:left-7 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-forest-950/75 hover:bg-emerald-800 text-white backdrop-blur-md border border-white/20 shadow-lg items-center justify-center opacity-0 pointer-events-none group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto group-focus-within/carousel:opacity-100 group-focus-within/carousel:pointer-events-auto transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((i) => (i + 1) % total)}
              aria-label="Dokumentasi Berikutnya"
              className="hidden md:flex absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full bg-forest-950/75 hover:bg-emerald-800 text-white backdrop-blur-md border border-white/20 shadow-lg items-center justify-center opacity-0 pointer-events-none group-hover/carousel:opacity-100 group-hover/carousel:pointer-events-auto group-focus-within/carousel:opacity-100 group-focus-within/carousel:pointer-events-auto transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        ) : null}
      </div>
    </section>
  );
}

