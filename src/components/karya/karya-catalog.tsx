"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronDown, Search, X } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { KaryaCard } from "@/components/cards/karya-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import {
  createExcerpt,
  estimateReadingMinutes,
  formatTanggalIndo,
} from "@/lib/format";
import type { Karya, KaryaKategori } from "@/types/database";
import { cn } from "@/lib/utils";

const KATEGORI_LIST: Array<"Semua" | KaryaKategori> = [
  "Semua",
  "Opini",
  "Esai",
  "Artikel",
  "Kolom",
  "Resensi",
];

const PAGE_SIZE = 6;

interface KaryaCatalogProps {
  items: Karya[];
}

export function KaryaCatalog({ items }: KaryaCatalogProps) {
  const [selectedKategori, setSelectedKategori] = useState<
    "Semua" | KaryaKategori
  >("Semua");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Hitung jumlah karya per kategori dalam 1 iterasi
  const countsByCategory = useMemo(() => {
    const map: Record<string, number> = { Semua: items.length };
    for (const item of items) {
      map[item.kategori] = (map[item.kategori] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat =
        selectedKategori === "Semua" || item.kategori === selectedKategori;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.judul.toLowerCase().includes(q) ||
        item.penulis.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q)
      );
    });
  }, [items, selectedKategori, query]);

  const showSpotlight =
    selectedKategori === "Semua" &&
    query.trim() === "" &&
    filteredItems.length > 0;

  const spotlightItem = showSpotlight ? filteredItems[0] : null;
  const gridSource = showSpotlight ? filteredItems.slice(1) : filteredItems;
  const displayedGrid = gridSource.slice(0, visibleCount);
  const hasMore = visibleCount < gridSource.length;

  function handleCategoryChange(cat: "Semua" | KaryaKategori) {
    setSelectedKategori(cat);
    setVisibleCount(PAGE_SIZE);
  }

  function handleReset() {
    setSelectedKategori("Semua");
    setQuery("");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Header + Pencarian Judul / Penulis */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <SectionHeader word1="Karya" word2="Kader" highlightOn="first" />
          <p className="text-sm sm:text-[0.9375rem] text-ink-muted max-w-2xl leading-relaxed">
            Kumpulan gagasan, refleksi, dan telaah kritis kader pelajar NU
            Kecamatan Bangsri dalam kategori Opini, Esai, Artikel, Kolom, dan
            Resensi.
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
            placeholder="Cari judul karya atau penulis..."
            aria-label="Cari judul karya atau penulis"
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

      {/* Bar Filter Kategori (PRD 4.3: Semua, Opini, Esai, Artikel, Kolom, Resensi) */}
      <div
        role="tablist"
        aria-label="Filter Kategori Karya"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        {KATEGORI_LIST.map((cat) => {
          const isAct = selectedKategori === cat;
          const count = countsByCategory[cat] ?? 0;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isAct}
              onClick={() => handleCategoryChange(cat)}
              className={cn(
                "shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer",
                isAct
                  ? "bg-emerald-800 text-gold-400 shadow-xs"
                  : "bg-surface text-ink-muted border border-line hover:text-forest-950 hover:border-emerald-600/35"
              )}
            >
              <span>{cat}</span>
              <span
                className={cn(
                  "px-1.5 py-0.5 rounded-full text-[10px] leading-none",
                  isAct
                    ? "bg-white/15 text-white"
                    : "bg-canvas text-ink-subtle"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Spotlight Karya Terbaru */}
      {spotlightItem ? (
        <Link
          href={`/karya/${spotlightItem.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 bg-surface rounded-[24px] overflow-hidden border border-line shadow-[var(--shadow-card)] hover:-translate-y-0.5 transition-all duration-300"
        >
          <div className="lg:col-span-5 relative min-h-[14.375rem] sm:min-h-[18.125rem] bg-forest-950 overflow-hidden">
            <Image
              src={optimizeCloudinaryUrl(spotlightItem.thumbnail_url, {
                width: 960,
              })}
              alt={spotlightItem.judul}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/15 to-transparent" />
            <div className="absolute top-4 left-4">
              <Badge variant="emerald">Karya Pilihan Terbaru</Badge>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-ink-subtle font-semibold">
                <Badge variant="goldSoft">{spotlightItem.kategori}</Badge>
                <span>•</span>
                <span>{formatTanggalIndo(spotlightItem.created_at, "long")}</span>
                <span>•</span>
                <span>
                  {estimateReadingMinutes(spotlightItem.isi_konten)} menit baca
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-forest-950 group-hover:text-emerald-600 transition-colors leading-[1.24]">
                {spotlightItem.judul}
              </h2>

              <p className="text-sm sm:text-[0.9375rem] text-ink-muted leading-relaxed">
                {createExcerpt(spotlightItem.isi_konten, 210)}
              </p>
            </div>

            <div className="pt-4 border-t border-line flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-emerald-800 text-gold-400 text-xs font-extrabold flex items-center justify-center shrink-0">
                  {spotlightItem.penulis
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </span>
                <div>
                  <span className="block text-xs sm:text-sm font-bold text-forest-950">
                    {spotlightItem.penulis}
                  </span>
                  <span className="block text-[11px] text-ink-subtle">
                    Penulis Kader
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-800 group-hover:translate-x-1 transition-transform">
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </Link>
      ) : null}

      {/* Daftar Kartu Karya */}
      {filteredItems.length === 0 ? (
        <div className="bg-surface rounded-[24px] p-10 sm:p-14 border border-line text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-600/12 text-emerald-800 mx-auto flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-extrabold text-forest-950">
            Karya Tidak Ditemukan
          </h3>
          <p className="text-sm text-ink-muted max-w-md mx-auto">
            Belum ada karya pada kategori atau kata kunci pencarian tersebut.
          </p>
          <div className="pt-1">
            <Button type="button" variant="outline" size="sm" onClick={handleReset}>
              Reset Filter & Pencarian
            </Button>
          </div>
        </div>
      ) : displayedGrid.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {displayedGrid.map((item) => (
            <KaryaCard key={item.id} item={item} showThumbnail />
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
            <span>Muat Karya Lainnya</span>
            <ChevronDown className="w-4 h-4 text-emerald-800" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}

