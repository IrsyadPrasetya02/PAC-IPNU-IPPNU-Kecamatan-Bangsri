import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KabarEditorForm } from "@/components/admin/kabar-editor-form";
import { getAdminKabarById } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Edit Kabar Berita",
};

export default async function AdminKabarEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const kabar = await getAdminKabarById(id);

  if (!kabar) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 05 • Edit Liputan Berita
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Edit Kabar Berita
        </h1>
      </div>

      <KabarEditorForm initialData={kabar} />
    </div>
  );
}

