"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteKegiatanAction,
} from "@/app/admin/crud-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatTanggalIndo } from "@/lib/format";
import type { Kegiatan } from "@/types/database";

interface KegiatanManagerProps {
  items: Kegiatan[];
  todayIso: string;
}


export function KegiatanManager({
  items,
  todayIso,
}: KegiatanManagerProps) {
  const [query, setQuery] = useState("");
  const [filterTime, setFilterTime] = useState<"all" | "upcoming" | "past">(
    "all"
  );
  const router = useRouter();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isDeleting, startDeleteTransition] = useTransition();

  function handleDelete(item: Kegiatan) {
    const confirmed = window.confirm(
      `Hapus agenda kegiatan "${item.judul}" pada ${formatTanggalIndo(item.tanggal, "long")}?`
    );
    if (!confirmed) return;

    startDeleteTransition(async () => {
      const res = await deleteKegiatanAction(item.id);
      setFeedback(res.error ? `Gagal: ${res.error}` : res.message ?? null);
    });
  }

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.judul.toLowerCase().includes(q) ||
      item.lokasi.toLowerCase().includes(q) ||
      item.deskripsi.toLowerCase().includes(q);

    if (!matchesSearch) return false;
    if (filterTime === "upcoming") return item.tanggal >= todayIso;
    if (filterTime === "past") return item.tanggal < todayIso;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Bar Aksi Atas */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-subtle" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul atau lokasi kegiatan..."
            className="w-full rounded-full border border-line bg-surface pl-10 pr-4 py-2.5 text-xs sm:text-sm text-forest-950 focus:border-emerald-800 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-line bg-surface p-1 text-xs font-bold">
            {(
              [
                { id: "all", label: "Semua" },
                { id: "upcoming", label: "Mendatang" },
                { id: "past", label: "Selesai" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTime(tab.id)}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  filterTime === tab.id
                    ? "bg-emerald-800 text-white"
                    : "text-ink-muted hover:text-forest-950"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Button
            type="button"
            variant="emerald"
            size="sm"
            onClick={() => router.push("/admin/kegiatan/baru")}
            className="py-2.5"
          >
            <Plus className="w-4 h-4 text-gold-400" />
            <span>Tambah Kegiatan</span>
          </Button>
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

      {/* Daftar Kegiatan */}
      {filtered.length === 0 ? (
        <div className="rounded-[1.5rem] bg-surface border border-line p-10 text-center space-y-3">
          <span className="w-12 h-12 rounded-2xl bg-secondary text-emerald-800 mx-auto flex items-center justify-center">
            <CalendarDays className="w-6 h-6" />
          </span>
          <h3 className="text-base font-extrabold text-forest-950">
            Belum Ada Jadwal Kegiatan
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">
            Tambahkan jadwal kegiatan agar tanggal otomatis ditandai emas pada
            Kalender Kegiatan di halaman Beranda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5">
          {filtered.map((item) => {
            const isUpcoming = item.tanggal >= todayIso;
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-surface border border-line p-4 sm:p-5 shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={isUpcoming ? "emerald" : "outline"}>
                      {formatTanggalIndo(item.tanggal, "long")}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-subtle">
                      <Clock className="w-3.5 h-3.5" />
                      {item.waktu}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-forest-950">
                    {item.judul}
                  </h3>

                  <p className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.lokasi}</span>
                  </p>

                  {item.deskripsi ? (
                    <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">
                      {item.deskripsi}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => router.push(`/admin/kegiatan/${item.id}/edit`)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas hover:bg-secondary px-3 py-2 text-xs font-bold text-forest-950 transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5 text-emerald-800" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => handleDelete(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/70 hover:bg-red-100 px-3 py-2 text-xs font-bold text-red-700 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
