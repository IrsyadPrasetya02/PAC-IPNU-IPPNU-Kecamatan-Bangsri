import type { Metadata } from "next";
import { KaryaEditorForm } from "@/components/admin/karya-editor-form";
import { requireAdminUser } from "@/lib/supabase/auth";

export const metadata: Metadata = {
  title: "Tulis Karya Baru",
};

export default async function AdminKaryaCreatePage() {
  await requireAdminUser();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 04 • Ruang Literasi Kader
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Tulis Karya Kader Baru
        </h1>
      </div>

      <KaryaEditorForm />
    </div>
  );
}

