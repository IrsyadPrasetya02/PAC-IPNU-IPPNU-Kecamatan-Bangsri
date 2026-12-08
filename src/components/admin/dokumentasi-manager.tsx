"use client";

import { useActionState, useState, useTransition } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Images,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteDokumentasiAction,
  saveDokumentasiAction,
  type CrudActionState,
} from "@/app/admin/crud-actions";
import { MultiImageUploadField } from "@/components/admin/image-upload-field";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatTanggalIndo } from "@/lib/format";
import type { Dokumentasi, Kegiatan } from "@/types/database";

interface DokumentasiManagerProps {
  albums: Dokumentasi[];
  kegiatanOptions: Pick<Kegiatan, "id" | "judul" | "tanggal">[];
  initialOpenCreate?: boolean;
}

const INITIAL_STATE: CrudActionState = {};

export function DokumentasiManager({
  albums,
  kegiatanOptions,
  initialOpenCreate = false,
}: DokumentasiManagerProps) {
  const [isFormOpen, setIsFormOpen] = useState(initialOpenCreate);
  const [editingAlbum, setEditingAlbum] = useState<Dokumentasi | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isDeleting, startDeleteTransition] = useTransition();

  const [state, formAction, isSaving] = useActionState(
    async (prevState: CrudActionState, formData: FormData) => {
      const res = await saveDokumentasiAction(prevState, formData);
      if (res.success) {
        setIsFormOpen(false);
        setEditingAlbum(null);
        setFeedback(res.message ?? "Album berhasil disimpan.");
      }
      return res;
    },
    INITIAL_STATE
  );

  function openCreate() {
    setEditingAlbum(null);
    setIsFormOpen(true);
    setFeedback(null);
  }

  function openEdit(album: Dokumentasi) {
    setEditingAlbum(album);
    setIsFormOpen(true);
    setFeedback(null);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingAlbum(null);
  }

  function handleDelete(album: Dokumentasi) {
    const confirmed = window.confirm(
      `Hapus seluruh album dokumentasi "${album.nama_kegiatan}" (${album.foto_urls.length} foto)?`
    );
    if (!confirmed) return;

    startDeleteTransition(async () => {
      const res = await deleteDokumentasiAction(album.id);
      setFeedback(res.error ? `Gagal: ${res.error}` : res.message ?? null);
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs sm:text-sm font-semibold text-ink-muted">
          Total <strong className="text-forest-950">{albums.length}</strong>{" "}
          album kegiatan tersimpan
        </p>

        <Button
          type="button"
          variant="emerald"
          size="sm"
          onClick={openCreate}
          className="py-2.5"
        >
          <Plus className="w-4 h-4 text-gold-400" />
          <span>Buat Album Baru</span>
        </Button>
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

      {/* Panel Form Buat / Edit Album */}
      {isFormOpen ? (
        <form
          key={editingAlbum?.id ?? "create-dokumentasi"}
          action={formAction}
          className="rounded-[1.5rem] bg-surface border border-emerald-800/30 p-5 sm:p-7 shadow-[var(--shadow-float)] space-y-5"
        >
          <input type="hidden" name="id" value={editingAlbum?.id ?? ""} />

          <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
            <h2 className="text-base sm:text-lg font-extrabold text-forest-950">
              {editingAlbum
                ? "Edit Album Dokumentasi"
                : "Buat Album Dokumentasi Kegiatan"}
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

          <div className="space-y-1.5">
            <label
              htmlFor="dok-kegiatan"
              className="block text-xs font-bold text-forest-950"
            >
              Terkait dengan Kegiatan (Relasi Halaman Detail Kegiatan)
            </label>
            <select
              id="dok-kegiatan"
              name="kegiatan_id"
              defaultValue={editingAlbum?.kegiatan_id ?? ""}
              className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm font-semibold text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            >
              <option value="">— Tidak terhubung (otomatis dicocokkan lewat nama/tanggal) —</option>
              {kegiatanOptions.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.judul} ({formatTanggalIndo(k.tanggal, "short")})
                </option>
              ))}
            </select>
            <p className="text-[0.6875rem] text-ink-subtle">
              Album yang terhubung akan tampil di halaman Detail Kegiatan terkait, dan kartunya di Beranda mengarah ke halaman tersebut.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5 md:col-span-2">
              <label
                htmlFor="dok-nama"
                className="block text-xs font-bold text-forest-950"
              >
                Nama Kegiatan
              </label>
              <input
                id="dok-nama"
                name="nama_kegiatan"
                type="text"
                required
                defaultValue={editingAlbum?.nama_kegiatan ?? ""}
                placeholder="Contoh: Konferancab PAC IPNU IPPNU Bangsri"
                className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="dok-tanggal"
                className="block text-xs font-bold text-forest-950"
              >
                Tanggal Kegiatan
              </label>
              <input
                id="dok-tanggal"
                name="tanggal_kegiatan"
                type="date"
                defaultValue={editingAlbum?.tanggal_kegiatan?.slice(0, 10) ?? ""}
                className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 md:col-span-3">
              <label
                htmlFor="dok-deskripsi"
                className="block text-xs font-bold text-forest-950"
              >
                Deskripsi Singkat (Opsional)
              </label>
              <textarea
                id="dok-deskripsi"
                name="deskripsi"
                rows={2}
                defaultValue={editingAlbum?.deskripsi ?? ""}
                placeholder="Keterangan singkat suasana atau lokasi kegiatan..."
                className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
              />
            </div>
          </div>

          <MultiImageUploadField
            photosName="foto_urls_json"
            coverName="cover_url"
            defaultPhotos={editingAlbum?.foto_urls ?? []}
            defaultCover={editingAlbum?.cover_url ?? ""}
            folder="pac-ipnu-ippnu-bangsri/dokumentasi"
          />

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
                  <span>Menyimpan Album...</span>
                </>
              ) : (
                <span>
                  {editingAlbum ? "Perbarui Album" : "Simpan Album"}
                </span>
              )}
            </Button>
          </div>
        </form>
      ) : null}

      {/* Grid Daftar Album Dokumentasi */}
      {albums.length === 0 ? (
        <div className="rounded-[1.5rem] bg-surface border border-line p-10 text-center space-y-3">
          <span className="w-12 h-12 rounded-2xl bg-secondary text-emerald-800 mx-auto flex items-center justify-center">
            <Images className="w-6 h-6" />
          </span>
          <h3 className="text-base font-extrabold text-forest-950">
            Belum Ada Album Dokumentasi
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">
            Buat album kegiatan dan unggah kumpulan foto dokumentasi untuk
            ditampilkan pada carousel Dokumentasi Kegiatan di Beranda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {albums.map((album) => {
            const count = Math.max(1, album.foto_urls?.length || 1);
            return (
              <article
                key={album.id}
                className="rounded-2xl bg-surface border border-line overflow-hidden shadow-[var(--shadow-card)] flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-forest-950 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={album.cover_url || album.foto_urls[0]}
                      alt={album.nama_kegiatan}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <Badge variant="emerald">{count} Foto</Badge>
                    </div>
                  </div>

                  <div className="p-4 space-y-1">
                    <span className="block text-[0.6875rem] font-semibold text-ink-subtle">
                      {formatTanggalIndo(album.tanggal_kegiatan, "long") ||
                        "Tanpa tanggal"}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-forest-950 line-clamp-2">
                      {album.nama_kegiatan}
                    </h3>
                    {album.deskripsi ? (
                      <p className="text-xs text-ink-muted line-clamp-2 pt-0.5">
                        {album.deskripsi}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 flex items-center justify-end gap-2 border-t border-line/70">
                  <button
                    type="button"
                    onClick={() => openEdit(album)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas hover:bg-secondary px-3 py-1.5 text-xs font-bold text-forest-950 transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5 text-emerald-800" />
                    <span>Kelola Foto</span>
                  </button>
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => handleDelete(album)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/70 hover:bg-red-100 px-3 py-1.5 text-xs font-bold text-red-700 transition-colors cursor-pointer disabled:opacity-50"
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
