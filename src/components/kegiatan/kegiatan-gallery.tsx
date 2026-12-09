"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, Download, Maximize2, X } from "lucide-react";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

interface KegiatanGalleryProps {
  photos: string[];
  title: string;
}

export function KegiatanGallery({ photos, title }: KegiatanGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);
  const total = photos.length;

  useEffect(() => {
    if (openIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelected(openIndex!);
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
      <div className="space-y-3">
        <button type="button" onClick={() => setOpenIndex(selected)}
          aria-label={`Perbesar foto ${selected + 1} dari ${total}`}
          className="relative block w-full aspect-[4/3] overflow-hidden rounded-xl border border-line bg-canvas cursor-zoom-in">
          <Image src={optimizeCloudinaryUrl(photos[selected], { width: 1200 })} alt={`${title} - Foto ${selected + 1}`}
            fill sizes="(min-width: 1024px) 500px, 100vw" className="object-contain" />
          <span className="absolute bottom-3 right-3 rounded-full bg-black/60 p-2 text-white"><Maximize2 size={16} /></span>
        </button>
        {total > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {photos.map((url, idx) => (
              <button key={`${url}-${idx}`} type="button" onClick={() => setSelected(idx)}
                aria-label={`Pilih foto ${idx + 1}`} aria-pressed={selected === idx}
                className={cn("relative size-16 shrink-0 overflow-hidden rounded-lg border-2 sm:size-20", selected === idx ? "border-emerald-700" : "border-transparent")}>
                <Image src={optimizeCloudinaryUrl(url, { width: 180 })} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {openIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri ${title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelected(openIndex);
              setOpenIndex(null);
            }
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-950/92 backdrop-blur-md p-3 sm:p-6"
        >
          <a
            href={photos[openIndex].replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/, "$1fl_attachment/").replace(/^(https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\/[^?]+)$/, "$1?download=")}
            download
            className="absolute top-4 right-16 z-10 inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/20"
          >
            <Download size={17} /> Unduh gambar
          </a>
          <button
            type="button"
            onClick={() => { setSelected(openIndex); setOpenIndex(null); }}
            aria-label="Tutup Galeri"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative h-[calc(100dvh-9rem)] w-full">
            <Image
              src={optimizeCloudinaryUrl(photos[openIndex], { width: 1600 })}
              alt={`${title} - Foto ${openIndex + 1}`}
              fill
              sizes="100vw"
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

