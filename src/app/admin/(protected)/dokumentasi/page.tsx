import type { Metadata } from "next";
import { DokumentasiManager } from "@/components/admin/dokumentasi-manager";
import { getAdminDokumentasiList, getAdminKegiatanList } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Manajemen Dokumentasi Kegiatan",
};

export default async function AdminDokumentasiPage({
  searchParams,
}: {
  searchParams: Promise<{ create?: string }>;
}) {
  const [albums, { items: kegiatanItems }, params] = await Promise.all([
    getAdminDokumentasiList(),
    getAdminKegiatanList(),
    searchParams,
  ]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 03 • Galeri Visual
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Manajemen Dokumentasi Kegiatan
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted">
          Buat album kegiatan, unggah banyak foto sekaligus ke Cloudinary, atur
          foto sampul, atau hapus foto tertentu.
        </p>
      </div>

      <DokumentasiManager
        albums={albums}
        kegiatanOptions={kegiatanItems.map((k) => ({
          id: k.id,
          judul: k.judul,
          tanggal: k.tanggal,
        }))}
        initialOpenCreate={params.create === "1"}
      />
    </div>
  );
}

