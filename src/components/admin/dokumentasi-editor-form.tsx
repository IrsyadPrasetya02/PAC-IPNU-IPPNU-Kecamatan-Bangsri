"use client";

import { useAdminNotification } from "@/components/admin/admin-notifications";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, X } from "lucide-react";
import { saveDokumentasiAction, type CrudActionState } from "@/app/admin/crud-actions";
import { Button } from "@/components/ui/button";
import { MultiImageUploadField } from "@/components/admin/image-upload-field";
import { formatTanggalIndo } from "@/lib/format";
import type { Dokumentasi, Kegiatan } from "@/types/database";

interface EditorProps {
  editingAlbum?: Dokumentasi;
  kegiatanOptions: Pick<Kegiatan, "id" | "judul" | "tanggal">[];
}

export function DokumentasiEditorForm({ editingAlbum, kegiatanOptions }: EditorProps) {
  const notify = useAdminNotification();
  const router = useRouter();
  function closeForm() {
    router.replace("/admin/dokumentasi");
  }

  const [state, formAction, isSaving] = useActionState(
    async (previous: CrudActionState, data: FormData) => {
      const result = await saveDokumentasiAction(previous, data);
      if (result.success) {
        notify(result.message ?? "Berhasil disimpan.");
        closeForm();
      }
      return result;
    },
    {}
  );

  return (
    <form
      key={editingAlbum?.id ?? "create-dokumentasi"}
      action={formAction}
      className="rounded-[1.5rem] bg-surface border border-emerald-800/30 p-5 sm:p-7 shadow-[var(--shadow-float)] space-y-5"
    >
      <input type="hidden" name="id" value={editingAlbum?.id ?? ""} />

      <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
        <h1 className="text-xl sm:text-2xl font-extrabold text-forest-950">
          {editingAlbum
            ? "Edit Album Dokumentasi"
            : "Buat Album Dokumentasi Kegiatan"}
        </h1>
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
          <option value="">Pilih Kegiatan (Anda dapat memilih kegiatan yang sesuai)</option>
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
  );
}
