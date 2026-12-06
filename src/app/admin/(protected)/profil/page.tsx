import type { Metadata } from "next";
import { ProfilSettingsForm } from "@/components/admin/profil-settings-form";
import { getAdminSiteSettings } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Profil & Pengaturan Situs",
};

export default async function AdminProfilPage() {
  const settings = await getAdminSiteSettings();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-emerald-800">
          Modul 01 • Pengaturan Umum
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
          Profil & Pengaturan Situs
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted">
          Kelola teks Tentang Kami, Visi & Misi, latar Hero Banner, serta kontak
          Footer.
        </p>
      </div>

      <ProfilSettingsForm settings={settings} />
    </div>
  );
}

