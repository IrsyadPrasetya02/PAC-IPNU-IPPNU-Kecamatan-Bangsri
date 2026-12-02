import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { createExcerpt, formatTanggalIndo } from "@/lib/format";
import type { Karya } from "@/types/database";

interface KaryaCardProps {
  item: Karya;
}

export function KaryaCard({ item }: KaryaCardProps) {
  const excerpt = createExcerpt(item.isi_konten, 132);
  const dateLabel = formatTanggalIndo(item.created_at, "short");

  return (
    <Link
      href={`/karya/${item.slug}`}
      className="group bg-surface rounded-[1.25rem] p-6 border border-line shadow-[var(--shadow-card)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="goldSoft">{item.kategori}</Badge>
          <span className="text-[0.6875rem] font-semibold text-ink-subtle">
            {dateLabel}
          </span>
        </div>

        <h3 className="text-[1.0625rem] font-extrabold text-forest-950 group-hover:text-emerald-600 transition-colors leading-[1.3]">
          {item.judul}
        </h3>

        <p className="text-[0.8125rem] text-ink-muted leading-[1.55]">{excerpt}</p>
      </div>

      <div className="pt-3.5 border-t border-line flex items-center justify-between text-xs">
        <span className="font-bold text-forest-950">Oleh {item.penulis}</span>
        <span className="font-bold text-emerald-600 group-hover:translate-x-0.5 transition-transform">
          Baca →
        </span>
      </div>
    </Link>
  );
}

