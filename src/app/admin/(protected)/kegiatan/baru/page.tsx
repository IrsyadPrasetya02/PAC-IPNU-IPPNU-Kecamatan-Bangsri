import type { Metadata } from "next";
import { KegiatanEditorForm } from "@/components/admin/kegiatan-editor-form";
import { getAdminKegiatanList } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Tambah Jadwal Kegiatan" };

export default async function Page() {
  const { todayIso } = await getAdminKegiatanList();

  return <KegiatanEditorForm todayIso={todayIso} />;
}
