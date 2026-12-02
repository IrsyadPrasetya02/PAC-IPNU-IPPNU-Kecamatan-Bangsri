"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Newspaper, Search, X } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { KabarCard } from "@/components/cards/kabar-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import {
  createExcerpt,
  estimateReadingMinutes,
  formatTanggalIndo,
} from "@/lib/format";
import type { Kabar } from "@/types/database";

const PAGE_SIZE = 6;

interface KabarCatalogProps {
  items: Kabar[];
}

export function KabarCatalog({ items }: KabarCatalogProps) {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.judul.toLowerCase().includes(q) ||
        item.isi_berita.toLowerCase().includes(q)
    );
  }, [items, query]);

  const showLeadBanner = query.trim() === "" && filteredItems.length > 0;
  const leadItem = showLeadBanner ? filteredItems[0] : null;
  const gridSource = showLeadBanner ? filteredItems.slice(1) : filteredItems;
  const displayedGrid = gridSource.slice(0, visibleCount);
  const hasMore = visibleCount < gridSource.length;

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Header + Pencarian Berita */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <SectionHeader word1="Kabar" word2="Terbaru" highlightOn="first" />
          <p className="text-sm sm:text-[0.9375rem] text-ink-muted max-w-2xl leading-relaxed">
            Liputan terbaru seputar kegiatan kaderisasi, pengabdian masyarakat,
            dan dinamika pelajar NU Kecamatan Bangsri.
          </p>
        </div>

        {/* Input Pencarian */}
        <div className="relative w-full md:w-84 shrink-0">
          <Search className="w-4 h-4 text-ink-subtle absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Cari judul atau isi berita..."
            aria-label="Cari berita organisasi"
            className="w-full pl-11 pr-10 py-3 rounded-full bg-surface border border-line text-sm text-forest-950 placeholder:text-ink-subtle shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Bersihkan pencarian"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full hover:bg-canvas flex items-center justify-center text-ink-subtle cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Headline Liputan Utama (Featured Lead News Card) */}
      {leadItem ? (
        <Link
          href={`/kabar/${leadItem.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 bg-forest-950 text-white rounded-[24px] overflow-hidden border border-white/15 shadow-[var(--shadow-float)] hover:-translate-y-0.5 transition-all duration-300"
        >
          <div className="lg:col-span-7 relative min-h-[15.625rem] sm:min-h-[21.25rem] bg-[#061F19] overflow-hidden">
            <Image
              src={optimizeCloudinaryUrl(leadItem.thumbnail_url, {
                width: 1200,
              })}
              alt={leadItem.judul}
              fill
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-forest-950/80" />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/75 font-semibold">
                <Badge variant="gold">Liputan Utama</Badge>
                <span>•</span>
                <span>{formatTanggalIndo(leadItem.created_at, "long")}</span>
                <span>•</span>
                <span>
                  {estimateReadingMinutes(leadItem.isi_berita)} menit baca
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-[1.625rem] font-extrabold text-white group-hover:text-gold-400 transition-colors leading-[1.26]">
                {leadItem.judul}
              </h2>

              <p className="text-sm text-white/80 leading-relaxed">
                {createExcerpt(leadItem.isi_berita, 200)}
              </p>
            </div>

            <div className="pt-4 border-t border-white/12 flex items-center justify-between text-xs sm:text-sm">
              <span className="text-white/60 font-medium">
                Warta PAC Bangsri
              </span>
              <span className="inline-flex items-center gap-1.5 font-bold text-gold-400 group-hover:translate-x-1 transition-transform">
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </Link>
      ) : null}

      {/* Grid Berita Lainnya */}
      {filteredItems.length === 0 ? (
        <div className="bg-surface rounded-[24px] p-10 sm:p-14 border border-line text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-600/12 text-emerald-800 mx-auto flex items-center justify-center">
            <Newspaper className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-extrabold text-forest-950">
            Berita Tidak Ditemukan
          </h3>
          <p className="text-sm text-ink-muted max-w-md mx-auto">
            Tidak ada berita yang cocok dengan kata kunci pencarian Anda.
          </p>
          <div className="pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setQuery("")}
            >
              Tampilkan Semua Berita
            </Button>
          </div>
        </div>
      ) : displayedGrid.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {displayedGrid.map((item) => (
            <KabarCard key={item.id} item={item} />
          ))}
        </div>
      ) : null}

      {/* Pagination / Load More */}
      {hasMore ? (
        <div className="flex justify-center pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            <span>Muat Berita Lainnya</span>
            <ChevronDown className="w-4 h-4 text-emerald-800" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}

