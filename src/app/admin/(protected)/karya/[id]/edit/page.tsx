import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KaryaEditorForm } from "@/components/admin/karya-editor-form";
import { getAdminKaryaById } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Edit Karya Kader",
};

export default async function AdminKaryaEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const karya = await getAdminKaryaById(id);

  if (!karya) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 04 • Edit Naskah Karya
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Edit Karya Kader
        </h1>
      </div>

      <KaryaEditorForm initialData={karya} />
    </div>
  );
}

