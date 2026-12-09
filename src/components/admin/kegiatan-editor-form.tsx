"use client";

import { useAdminNotification } from "@/components/admin/admin-notifications";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, X } from "lucide-react";
import { saveKegiatanAction, type CrudActionState } from "@/app/admin/crud-actions";
import { Button } from "@/components/ui/button";
import type { Kegiatan } from "@/types/database";

interface EditorProps {
  editingItem?: Kegiatan;
  todayIso: string;
}

export function KegiatanEditorForm({ editingItem, todayIso }: EditorProps) {
  const notify = useAdminNotification();
  const router = useRouter();
  function closeForm() {
    router.replace("/admin/kegiatan");
  }

  const [state, formAction, isSaving] = useActionState(
    async (previous: CrudActionState, data: FormData) => {
      const result = await saveKegiatanAction(previous, data);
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
      key={editingItem?.id ?? "create-kegiatan"}
      action={formAction}
      className="rounded-[1.5rem] bg-surface border border-emerald-800/30 p-5 sm:p-7 shadow-[var(--shadow-float)] space-y-5"
    >
      <input type="hidden" name="id" value={editingItem?.id ?? ""} />

      <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
        <h1 className="text-xl sm:text-2xl font-extrabold text-forest-950">
          {editingItem ? "Edit Jadwal Kegiatan" : "Tambah Jadwal Kegiatan Baru"}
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
  );
}
