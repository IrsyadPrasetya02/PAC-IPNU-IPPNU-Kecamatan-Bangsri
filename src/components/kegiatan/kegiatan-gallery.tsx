"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

interface KegiatanGalleryProps {
  photos: string[];
  title: string;
}

/**
 * Galeri foto dokumentasi pada halaman Detail Kegiatan:
 * grid thumbnail + Lightbox (klik foto, navigasi panah/keyboard, Esc untuk menutup).
 */
export function KegiatanGallery({ photos, title }: KegiatanGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const total = photos.length;

  useEffect(() => {
    if (openIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenIndex(null);
      } else if (e.key === "ArrowRight") {
        setOpenIndex((i) => (i === null ? null : (i + 1) % total));
      } else if (e.key === "ArrowLeft") {
        setOpenIndex((i) => (i === null ? null : (i - 1 + total) % total));
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex, total]);

  if (total === 0) {
    return (
      <div className="rounded-[1.25rem] bg-canvas border border-line p-8 text-center space-y-2">
        <span className="w-11 h-11 rounded-2xl bg-secondary text-emerald-800 mx-auto flex items-center justify-center">
          <Images className="w-5 h-5" />
        </span>
        <p className="text-sm font-semibold text-ink-muted">
          Dokumentasi foto kegiatan ini belum tersedia.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {photos.map((url, idx) => (
          <button
            key={`${url}-${idx}`}
            type="button"
            onClick={() => setOpenIndex(idx)}
            aria-label={`Buka foto ${idx + 1} dari ${total}`}
            className={cn(
              "group relative overflow-hidden rounded-[1rem] bg-forest-950 border border-line cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800",
              idx === 0 ? "col-span-2 md:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
            )}
          >
            <Image
              src={optimizeCloudinaryUrl(url, { width: idx === 0 ? 1200 : 700 })}
              alt={`${title} - Foto ${idx + 1}`}
              fill
              sizes={
                idx === 0
                  ? "(max-width: 768px) 100vw, 66vw"
                  : "(max-width: 768px) 50vw, 33vw"
              }
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {openIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri ${title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenIndex(null);
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-950/92 backdrop-blur-md p-3 sm:p-6"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Tutup Galeri"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative w-full max-w-5xl aspect-[16/10] max-h-[80vh]">
            <Image
              src={optimizeCloudinaryUrl(photos[openIndex], { width: 1600 })}
              alt={`${title} - Foto ${openIndex + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
            />
          </div>

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={() => setOpenIndex((openIndex - 1 + total) % total)}
                aria-label="Foto Sebelumnya"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setOpenIndex((openIndex + 1) % total)}
                aria-label="Foto Berikutnya"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3.5 py-1 text-xs font-bold text-white">
                {openIndex + 1} / {total}
              </span>
            </>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

