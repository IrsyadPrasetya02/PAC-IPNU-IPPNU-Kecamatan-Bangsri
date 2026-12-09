import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KegiatanEditorForm } from "@/components/admin/kegiatan-editor-form";
import { getAdminKegiatanList } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit Jadwal Kegiatan" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { items, todayIso } = await getAdminKegiatanList();
  const { id } = await params;
  const record = items.find((entry) => entry.id === id);
  if (!record) notFound();

  return <KegiatanEditorForm editingItem={record} todayIso={todayIso} />;
}
