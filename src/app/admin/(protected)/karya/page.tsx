import type { Metadata } from "next";
import { KaryaListManager } from "@/components/admin/karya-list-manager";
import { getAdminKaryaList } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Manajemen Karya Kader",
};

export default async function AdminKaryaListPage() {
  const items = await getAdminKaryaList();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 04 • Ruang Literasi Kader
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Manajemen Karya Kader
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted">
          Kelola opini, esai, artikel, kolom, dan resensi karya kader beserta
          status publikasinya.
        </p>
      </div>

      <KaryaListManager items={items} />
    </div>
  );
}

