import { cn } from "@/lib/utils";
import Image from "next/image";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { createExcerpt, formatTanggalIndo } from "@/lib/format";
import type { Karya } from "@/types/database";

interface KaryaCardProps {
  item: Karya;
  showThumbnail?: boolean;
}

export function KaryaCard({ item, showThumbnail = false }: KaryaCardProps) {
  const excerpt = createExcerpt(item.isi_konten, 132);
  const dateLabel = formatTanggalIndo(item.created_at, "short");

  return (
    <Link
      href={`/karya/${item.slug}`}
      className={cn(
        "group bg-surface rounded-[1.25rem] border border-line shadow-[var(--shadow-card)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800",
        showThumbnail ? "overflow-hidden" : "p-6 gap-5"
      )}
    >
      <div>
        {showThumbnail && (
          <div className="relative h-44 sm:h-[11.5rem] overflow-hidden bg-forest-950">
            <Image
              src={optimizeCloudinaryUrl(item.thumbnail_url, { width: 800 })}
              alt=""
              fill
              sizes="(min-width: 1200px) 350px, (min-width: 768px) 33vw, 100vw"
              className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-forest-950/15 to-forest-950/70 pointer-events-none" />
          </div>
        )}
        <div className={showThumbnail ? "p-5 pb-3 space-y-2.5" : "space-y-3"}>
          <div className="flex items-center justify-between gap-2">
            <Badge variant="goldSoft">{item.kategori}</Badge>
            <span className="text-[0.6875rem] font-semibold text-ink-subtle">
              {dateLabel}
            </span>
          </div>

          <h3 className={cn(showThumbnail && "line-clamp-2", "text-[1.0625rem] font-extrabold text-forest-950 group-hover:text-emerald-600 transition-colors leading-[1.3]")}>
            {item.judul}
          </h3>

          <p className={cn("text-[0.8125rem] text-ink-muted leading-[1.55]", showThumbnail && "line-clamp-3")}>{excerpt}</p>
        </div>
      </div>

      <div className={cn("flex items-center justify-between gap-2 text-xs", showThumbnail ? "px-5 pb-5 pt-2" : "pt-3.5 border-t border-line")}>
        <span className="font-bold text-forest-950">Oleh {item.penulis}</span>
        <span className="font-bold text-emerald-600 group-hover:translate-x-0.5 transition-transform">
          Baca →
        </span>
      </div>
    </Link>
  );
}

