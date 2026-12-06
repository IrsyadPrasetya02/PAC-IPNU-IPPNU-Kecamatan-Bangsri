import type { Metadata } from "next";
import { KabarEditorForm } from "@/components/admin/kabar-editor-form";
import { requireAdminUser } from "@/lib/supabase/auth";

export const metadata: Metadata = {
  title: "Buat Kabar Baru",
};

export default async function AdminKabarCreatePage() {
  await requireAdminUser();
  const now = new Date();
  const defaultDateIso = new Date(now.getTime() + 7 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 05 • Warta & Liputan
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Buat Kabar Berita Baru
        </h1>
      </div>

      <KabarEditorForm defaultDateIso={defaultDateIso} />
    </div>
  );
}

