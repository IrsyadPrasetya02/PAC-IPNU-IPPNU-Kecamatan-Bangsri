"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Feather,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteKaryaAction,
  toggleKaryaPublishAction,
} from "@/app/admin/crud-actions";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { formatTanggalIndo } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Karya, KaryaKategori } from "@/types/database";

const KATEGORI_FILTER: Array<"Semua" | KaryaKategori> = [
  "Semua",
  "Opini",
  "Esai",
  "Artikel",
  "Kolom",
  "Resensi",
];

export function KaryaListManager({ items }: { items: Karya[] }) {
  const [query, setQuery] = useState("");
  const [kategori, setKategori] = useState<"Semua" | KaryaKategori>("Semua");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">(
    "all"
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleTogglePublish(item: Karya) {
    startTransition(async () => {
      const res = await toggleKaryaPublishAction(
        item.id,
        item.slug,
        !item.is_published
      );
      setFeedback(res.error ? `Gagal: ${res.error}` : res.message ?? null);
    });
  }

  function handleDelete(item: Karya) {
    if (!window.confirm(`Hapus naskah karya "${item.judul}" oleh ${item.penulis}?`)) {
      return;
    }
    startTransition(async () => {
      const res = await deleteKaryaAction(item.id, item.slug);
      setFeedback(res.error ? `Gagal: ${res.error}` : res.message ?? null);
    });
  }

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.judul.toLowerCase().includes(q) ||
      item.penulis.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    if (kategori !== "Semua" && item.kategori !== kategori) return false;
    if (statusFilter === "published" && !item.is_published) return false;
    if (statusFilter === "draft" && item.is_published) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Bar Pencarian & Tombol Tulis Karya */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-subtle" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul karya atau nama penulis..."
            className="w-full rounded-full border border-line bg-surface pl-10 pr-4 py-2.5 text-xs sm:text-sm text-forest-950 focus:border-emerald-800 focus:outline-none"
          />
        </div>

        <Link
          href="/admin/karya/baru"
          className={cn(buttonVariants({ variant: "emerald", size: "sm" }), "py-2.5")}
        >
          <Plus className="w-4 h-4 text-gold-400" />
          <span>Tulis Karya Baru</span>
        </Link>
      </div>

      {/* Filter Kategori & Status */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {KATEGORI_FILTER.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => setKategori(kat)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                kategori === kat
                  ? "bg-emerald-800 text-white"
                  : "bg-surface border border-line text-ink-muted hover:text-forest-950"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-full border border-line bg-surface p-1 text-xs font-bold">
          {(
            [
              { id: "all", label: "Semua" },
              { id: "published", label: "Published" },
              { id: "draft", label: "Draft" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStatusFilter(s.id)}
              className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                statusFilter === s.id
                  ? "bg-forest-950 text-white"
                  : "text-ink-muted hover:text-forest-950"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {feedback ? (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-800/25 bg-secondary px-4 py-3 text-xs sm:text-sm font-semibold text-forest-950">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" />
            <span>{feedback}</span>
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Tutup pesan"
            className="text-ink-subtle hover:text-forest-950 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="rounded-[1.5rem] bg-surface border border-line p-10 text-center space-y-3">
          <span className="w-12 h-12 rounded-2xl bg-secondary text-emerald-800 mx-auto flex items-center justify-center">
            <Feather className="w-6 h-6" />
          </span>
          <h3 className="text-base font-extrabold text-forest-950">
            Belum Ada Karya Ditemukan
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">
            Mulai publikasikan gagasan, esai, dan tulisan kader melalui tombol
            Tulis Karya Baru.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-surface border border-line p-4 sm:p-5 shadow-[var(--shadow-card)] flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="goldSoft">{item.kategori}</Badge>
                  <Badge variant={item.is_published ? "emerald" : "outline"}>
                    {item.is_published ? "Published" : "Draft"}
                  </Badge>
                  <span className="text-xs text-ink-subtle font-medium">
                    {formatTanggalIndo(item.created_at, "long")}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-forest-950 truncate">
                  {item.judul}
                </h3>

                <p className="text-xs text-ink-muted">
                  Penulis: <strong className="text-forest-950">{item.penulis}</strong>{" "}
                  • <span className="font-mono text-[0.6875rem]">/karya/{item.slug}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {item.is_published ? (
                  <Link
                    href={`/karya/${item.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-line bg-canvas hover:bg-secondary px-3 py-1.5 text-xs font-bold text-ink-muted hover:text-forest-950 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Lihat</span>
                  </Link>
                ) : null}

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleTogglePublish(item)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas hover:bg-secondary px-3 py-1.5 text-xs font-bold text-forest-950 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {item.is_published ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5 text-ink-subtle" />
                      <span>Jadikan Draft</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5 text-emerald-800" />
                      <span>Tayangkan</span>
                    </>
                  )}
                </button>

                <Link
                  href={`/admin/karya/${item.id}/edit`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas hover:bg-secondary px-3 py-1.5 text-xs font-bold text-forest-950 transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5 text-emerald-800" />
                  <span>Edit</span>
                </Link>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleDelete(item)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/70 hover:bg-red-100 px-3 py-1.5 text-xs font-bold text-red-700 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

