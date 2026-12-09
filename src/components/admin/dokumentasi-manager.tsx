"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  CheckCircle2,
  Images,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteDokumentasiAction,
} from "@/app/admin/crud-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatTanggalIndo } from "@/lib/format";
import type { Dokumentasi } from "@/types/database";

interface DokumentasiManagerProps {
  albums: Dokumentasi[];
}


export function DokumentasiManager({
  albums,
}: DokumentasiManagerProps) {
  const router = useRouter();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isDeleting, startDeleteTransition] = useTransition();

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
          onClick={() => router.push("/admin/dokumentasi/baru")}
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
                    onClick={() => router.push(`/admin/dokumentasi/${album.id}/edit`)}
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
