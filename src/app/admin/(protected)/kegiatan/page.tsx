import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { KegiatanManager } from "@/components/admin/kegiatan-manager";
import { getAdminKegiatanList } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Manajemen Kalender Kegiatan",
};

export default async function AdminKegiatanPage({
  searchParams,
}: {
  searchParams: Promise<{ create?: string }>;
}) {
  if ((await searchParams).create === "1") redirect("/admin/kegiatan/baru");
  const { items, todayIso } = await getAdminKegiatanList();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 02 • Agenda Organisasi
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Manajemen Kalender Kegiatan
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted">
          Tambah, perbarui, dan hapus agenda kegiatan yang tampil pada kalender
          interaktif halaman Beranda.
        </p>
      </div>

      <KegiatanManager
        items={items}
        todayIso={todayIso}
      />
    </div>
  );
}

