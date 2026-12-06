"use client";

import { useActionState, useState, useTransition } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteKegiatanAction,
  saveKegiatanAction,
  type CrudActionState,
} from "@/app/admin/crud-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatTanggalIndo } from "@/lib/format";
import type { Kegiatan } from "@/types/database";

interface KegiatanManagerProps {
  items: Kegiatan[];
  todayIso: string;
  initialOpenCreate?: boolean;
}

const INITIAL_STATE: CrudActionState = {};

export function KegiatanManager({
  items,
  todayIso,
  initialOpenCreate = false,
}: KegiatanManagerProps) {
  const [isFormOpen, setIsFormOpen] = useState(initialOpenCreate);
  const [editingItem, setEditingItem] = useState<Kegiatan | null>(null);
  const [query, setQuery] = useState("");
  const [filterTime, setFilterTime] = useState<"all" | "upcoming" | "past">(
    "all"
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isDeleting, startDeleteTransition] = useTransition();

  const [state, formAction, isSaving] = useActionState(
    async (prevState: CrudActionState, formData: FormData) => {
      const res = await saveKegiatanAction(prevState, formData);
      if (res.success) {
        setIsFormOpen(false);
        setEditingItem(null);
        setFeedback(res.message ?? "Berhasil disimpan.");
      }
      return res;
    },
    INITIAL_STATE
  );

  function openCreate() {
    setEditingItem(null);
    setIsFormOpen(true);
    setFeedback(null);
  }

  function openEdit(item: Kegiatan) {
    setEditingItem(item);
    setIsFormOpen(true);
    setFeedback(null);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingItem(null);
  }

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
            onClick={openCreate}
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

      {/* Panel Form Tambah / Edit Kegiatan */}
      {isFormOpen ? (
        <form
          key={editingItem?.id ?? "create-kegiatan"}
          action={formAction}
          className="rounded-[1.5rem] bg-surface border border-emerald-800/30 p-5 sm:p-7 shadow-[var(--shadow-float)] space-y-5"
        >
          <input type="hidden" name="id" value={editingItem?.id ?? ""} />

          <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
            <h2 className="text-base sm:text-lg font-extrabold text-forest-950">
              {editingItem ? "Edit Jadwal Kegiatan" : "Tambah Jadwal Kegiatan Baru"}
            </h2>
            <button
              type="button"
              onClick={closeForm}
              aria-label="Tutup form"
              className="w-8 h-8 rounded-full bg-canvas hover:bg-muted flex items-center justify-center text-ink-muted cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {state?.error ? (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{state.error}</span>
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5 md:col-span-2">
              <label
                htmlFor="kegiatan-judul"
                className="block text-xs font-bold text-forest-950"
              >
                Judul Kegiatan
              </label>
              <input
                id="kegiatan-judul"
                name="judul"
                type="text"
                required
                defaultValue={editingItem?.judul ?? ""}
                placeholder="Contoh: MAKESTA Raya Zona Utara"
                className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="kegiatan-tanggal"
                className="block text-xs font-bold text-forest-950"
              >
                Tanggal Pelaksanaan
              </label>
              <input
                id="kegiatan-tanggal"
                name="tanggal"
                type="date"
                required
                defaultValue={editingItem?.tanggal?.slice(0, 10) ?? todayIso}
                className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="kegiatan-waktu"
                className="block text-xs font-bold text-forest-950"
              >
                Jam / Waktu
              </label>
              <input
                id="kegiatan-waktu"
                name="waktu"
                type="text"
                required
                defaultValue={editingItem?.waktu ?? "08.00 WIB - Selesai"}
                placeholder="08.00 WIB - Selesai"
                className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label
                htmlFor="kegiatan-lokasi"
                className="block text-xs font-bold text-forest-950"
              >
                Lokasi Kegiatan
              </label>
              <input
                id="kegiatan-lokasi"
                name="lokasi"
                type="text"
                required
                defaultValue={editingItem?.lokasi ?? ""}
                placeholder="Contoh: Gedung MWC NU Kecamatan Bangsri"
                className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label
                htmlFor="kegiatan-deskripsi"
                className="block text-xs font-bold text-forest-950"
              >
                Deskripsi Singkat Kegiatan
              </label>
              <textarea
                id="kegiatan-deskripsi"
                name="deskripsi"
                rows={3}
                defaultValue={editingItem?.deskripsi ?? ""}
                placeholder="Jelaskan rangkaian singkat, peserta, atau informasi penting kegiatan..."
                className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 leading-relaxed focus:bg-surface focus:border-emerald-800 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={closeForm}
            >
              Batal
            </Button>
            <Button
              type="submit"
              variant="emerald"
              size="sm"
              disabled={isSaving}
              className="px-5 py-2.5"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <span>
                  {editingItem ? "Perbarui Kegiatan" : "Simpan Kegiatan"}
                </span>
              )}
            </Button>
          </div>
        </form>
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
                    onClick={() => openEdit(item)}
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
