import type { Metadata } from "next";
import { DokumentasiEditorForm } from "@/components/admin/dokumentasi-editor-form";
import { getAdminKegiatanList } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Tambah Album Dokumentasi" };

export default async function Page() {
  const { items } = await getAdminKegiatanList();

  return <DokumentasiEditorForm kegiatanOptions={items.map(({ id, judul, tanggal }) => ({ id, judul, tanggal }))} />;
}
