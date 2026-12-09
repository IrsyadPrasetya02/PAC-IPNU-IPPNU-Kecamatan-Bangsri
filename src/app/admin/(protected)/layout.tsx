import { AdminNotifications } from "@/components/admin/admin-notifications";
import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ExternalLink, LogOut, ShieldCheck } from "lucide-react";
import { logoutAdminAction } from "@/app/admin/actions";
import {
  AdminMobileBottomNav,
  AdminSidebarNav,
} from "@/components/admin/admin-nav";
import { BrandLogos } from "@/components/layout/brand-logos";
import { requireAdminUser } from "@/lib/supabase/auth";

async function AdminProtectedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const user = await requireAdminUser();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Header Admin Panel */}
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md">
        <div className="max-w-[84rem] mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2.5 sm:gap-4">
          <Link
            href="/admin"
            className="min-w-0 inline-flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 rounded-lg"
          >
            <BrandLogos size={26} className="gap-1.5 sm:gap-2" />
            <div className="min-w-0 leading-tight">
              <span className="block text-xs sm:text-sm font-extrabold text-forest-950 truncate">
                Admin Panel
              </span>
              <span className="hidden sm:block text-[0.6875rem] font-medium text-ink-subtle truncate">
                PAC IPNU IPPNU Kec. Bangsri
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div className="hidden md:inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-forest-950 border border-emerald-800/15">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
              <span className="max-w-[14rem] truncate">{user.email}</span>
            </div>

            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lihat Situs Publik"
              title="Lihat Situs Publik"
              className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3.5 sm:py-1.5 rounded-full border border-line bg-canvas text-xs font-bold text-ink-muted hover:text-forest-950 hover:border-emerald-800/30 transition-colors"
            >
              <span className="hidden sm:inline">Lihat Situs</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </Link>

            <form action={logoutAdminAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-forest-950 hover:bg-emerald-800 text-white px-3 sm:px-3.5 py-2 sm:py-1.5 text-xs font-bold transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span>Keluar</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Workspace 2 Kolom: Sidebar Desktop + Konten Modul */}
      <div className="flex-1 max-w-[84rem] w-full mx-auto px-4 sm:px-6 pt-6 pb-24 sm:pt-8 lg:pb-8 grid grid-cols-1 lg:grid-cols-[15.5rem_minmax(0,1fr)] gap-6 lg:gap-8 items-start">
        <aside className="hidden lg:block sticky top-24 rounded-2xl bg-surface border border-line p-3.5 shadow-[var(--shadow-card)] space-y-4">
          <div className="px-2.5 pt-1">
            <span className="text-[0.6875rem] font-mono font-bold uppercase tracking-wider text-ink-subtle">
              Menu Pengelolaan
            </span>
          </div>
          <AdminSidebarNav />
        </aside>

        <main className="min-w-0">{children}</main>
      </div>

      {/* Floating Bottom Icon Navigation khusus Mobile/Tablet (< lg) */}
      <AdminMobileBottomNav />
    </div>
  );
}

function AdminShellFallback() {
  return (
    <div className="min-h-screen flex flex-col animate-pulse" aria-hidden="true">
      <div className="h-16 border-b border-line bg-surface" />
      <div className="max-w-[84rem] w-full mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-[15.5rem_minmax(0,1fr)] gap-8">
        <div className="hidden lg:block h-72 rounded-2xl bg-surface border border-line" />
        <div className="space-y-6">
          <div className="h-28 rounded-[1.5rem] bg-surface border border-line" />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="h-28 rounded-[1.25rem] bg-surface border border-line" />
            <div className="h-28 rounded-[1.25rem] bg-surface border border-line" />
            <div className="h-28 rounded-[1.25rem] bg-surface border border-line" />
            <div className="h-28 rounded-[1.25rem] bg-surface border border-line" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AdminShellFallback />}>
      <AdminNotifications>
        <AdminProtectedShell>{children}</AdminProtectedShell>
      </AdminNotifications>
    </Suspense>
  );
}
