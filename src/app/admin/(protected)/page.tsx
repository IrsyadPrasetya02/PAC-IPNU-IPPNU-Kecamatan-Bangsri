import { CheckCircle2 } from "lucide-react";
import { requireAdminUser } from "@/lib/supabase/auth";

export default async function AdminHomePage() {
  const user = await requireAdminUser();

  return (
    <div className="rounded-[1.5rem] bg-surface border border-line p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-3">
      <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-emerald-800">
        <CheckCircle2 className="w-4 h-4" />
        <span>Sesi Terautentikasi</span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950 tracking-tight">
        Selamat Datang di Admin Panel
      </h1>

      <p className="text-sm text-ink-muted leading-relaxed max-w-2xl">
        Anda berhasil masuk sebagai{" "}
        <strong className="text-forest-950">{user.email}</strong>. Proteksi rute{" "}
        <code className="font-mono text-xs bg-canvas px-1.5 py-0.5 rounded">
          /admin/*
        </code>{" "}
        dan autentikasi Supabase Auth telah aktif, siap dilanjutkan ke modul
        statistik Dashboard serta form CRUD pada tahap berikutnya.
      </p>
    </div>
  );
}

