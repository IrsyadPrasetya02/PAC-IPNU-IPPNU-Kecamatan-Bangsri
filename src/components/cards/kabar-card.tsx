import Image from "next/image";
import Link from "next/link";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { createExcerpt, formatTanggalIndo } from "@/lib/format";
import type { Kabar } from "@/types/database";

interface KabarCardProps {
  item: Kabar;
}

export function KabarCard({ item }: KabarCardProps) {
  const thumbSrc = optimizeCloudinaryUrl(item.thumbnail_url, { width: 800 });
  const summary = createExcerpt(item.isi_berita, 130);
  const dateLabel = formatTanggalIndo(item.created_at, "short");

  return (
    <Link
      href={`/kabar/${item.slug}`}
      className="group bg-surface rounded-[1.25rem] overflow-hidden border border-line shadow-[var(--shadow-card)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
    >
      <div>
        <div className="relative h-44 sm:h-[11.5rem] overflow-hidden bg-forest-950">
          <Image
            src={thumbSrc}
            alt={item.judul}
            fill
            sizes="(max-width: 768px) 100vw, 390px"
            className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/15 to-forest-950/70 pointer-events-none" />
        </div>

        <div className="p-5 pb-3 space-y-2.5">
          <span className="block text-[0.6875rem] font-bold text-emerald-600">
            {dateLabel}
          </span>
          <h3 className="text-base font-extrabold text-forest-950 group-hover:text-emerald-600 transition-colors leading-[1.32] line-clamp-2">
            {item.judul}
          </h3>
          <p className="text-[0.8125rem] text-ink-muted leading-[1.52] line-clamp-3">
            {summary}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2">
        <span className="text-xs font-bold text-emerald-800 group-hover:translate-x-0.5 inline-block transition-transform">
          Baca Selengkapnya →
        </span>
      </div>
    </Link>
  );
}

