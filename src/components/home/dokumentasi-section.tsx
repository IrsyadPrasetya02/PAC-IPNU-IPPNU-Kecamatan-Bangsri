"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { formatTanggalIndo } from "@/lib/format";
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
  const [activeAlbum, setActiveAlbum] = useState<Dokumentasi | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const activePhotos = activeAlbum
    ? activeAlbum.foto_urls.length > 0
      ? activeAlbum.foto_urls
      : [activeAlbum.cover_url]
    : [];

  function openLightbox(album: Dokumentasi) {
    setActiveAlbum(album);
    setActivePhotoIndex(0);
  }

  function closeLightbox() {
    setActiveAlbum(null);
    setActivePhotoIndex(0);
  }

  useEffect(() => {
    if (!activeAlbum) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        setActivePhotoIndex((i) => (i + 1) % Math.max(1, activePhotos.length));
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex(
          (i) => (i - 1 + Math.max(1, activePhotos.length)) % Math.max(1, activePhotos.length)
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeAlbum, activePhotos.length]);

  // Gandakan array minimal 2x agar animasi translateX(-50%) berjalan tanpa putus
  const baseList =
    albums.length > 0 && albums.length < 4 ? [...albums, ...albums] : albums;
  const marqueeItems = [...baseList, ...baseList];

  return (
    <section id="dokumentasi-section" className="space-y-9 overflow-hidden">
      {/* Centered Themed Header */}
      <div className="max-w-[1200px] mx-auto px-4 text-center space-y-3">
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

      {/* Auto-Scrolling Staggered Editorial Cards (Pause on Hover / Focus) */}
      <div className="doc-marquee-wrap relative py-3">
        <div className="doc-marquee-track items-center gap-6 px-3">
          {marqueeItems.map((album, idx) => {
            const isFeatured = idx % 2 === 1;
            const photoCount = Math.max(1, album.foto_urls?.length || 1);
            const coverSrc = optimizeCloudinaryUrl(album.cover_url, {
              width: 800,
            });
            const dateStr = formatTanggalIndo(album.tanggal_kegiatan, "short");

            return (
              <article
                key={`${album.id}-${idx}`}
                onClick={() => openLightbox(album)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(album);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Buka galeri dokumentasi ${album.nama_kegiatan}`}
                className={cn(
                  "group relative shrink-0 bg-[#051612] border overflow-hidden cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800",
                  isFeatured
                    ? "w-[280px] sm:w-[336px] h-[390px] sm:h-[434px] rounded-[22px] shadow-[var(--shadow-elevated)] border-white/20"
                    : "w-[248px] sm:w-[292px] h-[334px] sm:h-[366px] rounded-[20px] shadow-[var(--shadow-card)] border-white/15"
                )}
              >
                <Image
                  src={coverSrc}
                  alt={album.nama_kegiatan}
                  fill
                  sizes="(max-width: 640px) 280px, 340px"
                  className="object-cover opacity-50 group-hover:scale-105 group-hover:opacity-65 transition-all duration-500"
                />

                {/* Studio Radial Glow & Dark Vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(28,135,93,0.34),transparent_70%)] pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#04120E]/65 via-[#072019]/15 to-[#03100D]/96 pointer-events-none" />

                {/* Featured Crosshair Star Detail */}
                {isFeatured ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 right-5 w-20 h-20 flex items-center justify-center opacity-50"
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
                        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061A15]/65 backdrop-blur-xs border text-[9px] font-bold tracking-wider uppercase",
                        isFeatured
                          ? "border-gold-500/45 text-gold-400"
                          : "border-white/30 text-white/90"
                      )}
                    >
                      <Images className="w-3 h-3" />
                      <span>{photoCount} Foto Kegiatan</span>
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    <h3
                      className={cn(
                        "font-semibold text-white leading-[1.14] line-clamp-2",
                        isFeatured
                          ? "text-xl sm:text-[24px]"
                          : "text-lg sm:text-[20px]"
                      )}
                    >
                      {album.nama_kegiatan}
                    </h3>
                    <p className="text-[10px] text-white/75 leading-[1.38] max-w-[116px] shrink-0 text-right sm:text-left">
                      {dateStr ? `${dateStr}` : "Dokumentasi"}
                      {album.deskripsi ? (
                        <span className="block text-white/60 line-clamp-2">
                          {album.deskripsi}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ==================== MODAL LIGHTBOX GALERI KEGIATAN ==================== */}
      {activeAlbum ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri ${activeAlbum.nama_kegiatan}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-950/88 backdrop-blur-md p-3 sm:p-6"
        >
          <div className="bg-surface rounded-[24px] max-w-4xl w-full overflow-hidden border border-line shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-line">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600">
                  {formatTanggalIndo(activeAlbum.tanggal_kegiatan, "long") ||
                    "Arsip Visual"}{" "}
                  • {activePhotos.length} Foto
                </span>
                <h3 className="font-extrabold text-lg sm:text-xl text-forest-950">
                  {activeAlbum.nama_kegiatan}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup Galeri"
                className="w-9 h-9 rounded-full bg-canvas hover:bg-emerald-800 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Featured Photo Stage */}
            <div className="relative bg-forest-950 w-full aspect-[16/10] max-h-[58vh] flex items-center justify-center overflow-hidden">
              <Image
                src={optimizeCloudinaryUrl(activePhotos[activePhotoIndex], {
                  width: 1400,
                })}
                alt={`${activeAlbum.nama_kegiatan} - Foto ${activePhotoIndex + 1}`}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain"
              />

              {activePhotos.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex(
                        (i) => (i - 1 + activePhotos.length) % activePhotos.length
                      )
                    }
                    aria-label="Foto Sebelumnya"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-forest-950/75 hover:bg-emerald-800 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex((i) => (i + 1) % activePhotos.length)
                    }
                    aria-label="Foto Berikutnya"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-forest-950/75 hover:bg-emerald-800 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Thumbnail Strip */}
            {activePhotos.length > 1 ? (
              <div className="px-5 sm:px-6 py-3.5 bg-canvas border-t border-line flex items-center gap-2.5 overflow-x-auto">
                {activePhotos.map((photoUrl, idx) => (
                  <button
                    key={`${photoUrl}-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`Pilih foto ${idx + 1}`}
                    className={cn(
                      "relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer",
                      idx === activePhotoIndex
                        ? "border-gold-500 scale-105 shadow-sm"
                        : "border-transparent opacity-65 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={optimizeCloudinaryUrl(photoUrl, { width: 240 })}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}

