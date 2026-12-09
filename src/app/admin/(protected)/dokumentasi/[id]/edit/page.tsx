import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DokumentasiEditorForm } from "@/components/admin/dokumentasi-editor-form";
import { getAdminKegiatanList, getAdminDokumentasiList } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit Album Dokumentasi" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { items } = await getAdminKegiatanList();
  const { id } = await params;
  const record = (await getAdminDokumentasiList()).find((entry) => entry.id === id);
  if (!record) notFound();

  return <DokumentasiEditorForm editingAlbum={record} kegiatanOptions={items.map(({ id, judul, tanggal }) => ({ id, judul, tanggal }))} />;
}
