import type { Metadata } from "next";
import { KabarListManager } from "@/components/admin/kabar-list-manager";
import { getAdminKabarList } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Manajemen Kabar Berita",
};

export default async function AdminKabarListPage() {
  const items = await getAdminKabarList();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 05 • Warta & Liputan
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Manajemen Kabar Berita
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted">
          Publikasikan berita terbaru, liputan kegiatan, dan informasi pelajar
          NU Kecamatan Bangsri.
        </p>
      </div>

      <KabarListManager items={items} />
    </div>
  );
}

