import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info, ShieldCheck } from "lucide-react";
import { BrandLogos } from "@/components/layout/brand-logos";
import { LoginForm, LoginFormSkeleton } from "@/components/admin/login-form";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export const metadata: Metadata = {
  title: "Login Admin",
  description:
    "Halaman autentikasi pengurus PAC IPNU IPPNU Kecamatan Bangsri.",
};

export default function AdminLoginPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <main className="min-h-screen w-full bg-canvas flex flex-col justify-center items-center px-4 py-10 sm:px-6 relative overflow-hidden">
      {/* Subtle Ambient Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[52rem] h-[28rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(19,91,67,0.10)_0%,rgba(234,179,8,0.05)_45%,transparent_75%)]"
      />

      <div className="relative z-10 w-full max-w-[56rem] space-y-5">
        {/* Back Link to Public Homepage */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-[0.8125rem] font-bold text-ink-muted hover:text-emerald-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda Publik</span>
          </Link>
        </div>

        {/* 2-Column Heritage Bento Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[1.625rem] sm:rounded-[1.75rem] overflow-hidden bg-surface border border-line shadow-[var(--shadow-float)]">
          {/* Kolom Kiri: Identitas Organisasi */}
          <div
            className="lg:col-span-5 relative overflow-hidden p-7 sm:p-9 text-white flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-white/15"
            style={{
              background:
                "linear-gradient(148deg, #071F19 0%, #0C3328 46%, #135B43 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hero-dots opacity-70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-2 -bottom-5 text-[5rem] font-extrabold italic leading-none text-white/[0.07]"
            >
              ADMIN
            </span>

            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full bg-white/95 px-3.5 py-2 shadow-sm border border-white">
                <BrandLogos size={34} />
              </div>

              <div className="space-y-2.5">
                <span className="inline-block text-[0.6875rem] font-mono font-bold uppercase tracking-widest text-gold-400">
                  Sistem Informasi Organisasi
                </span>
                <h1 className="text-2xl sm:text-[1.875rem] font-extrabold leading-[1.15] tracking-tight">
                  Portal Pengurus{" "}
                  <span
                    className="block text-gold-400 italic font-semibold mt-0.5"
                    style={{ fontFamily: "var(--font-serif-italic)" }}
                  >
                    PAC Bangsri
                  </span>
                </h1>
                <p className="text-xs sm:text-[0.8125rem] text-white/80 leading-relaxed pt-1">
                  Kelola profil organisasi, agenda kalender kegiatan, galeri
                  dokumentasi, ruang literasi karya kader, serta publikasi kabar
                  secara terpusat.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-2.5 rounded-xl bg-forest-950/55 border border-white/15 px-3.5 py-2.5 text-[0.75rem] text-white/85">
              <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Akses khusus pengurus terdaftar (Supabase Auth & RLS)</span>
            </div>
          </div>

          {/* Kolom Kanan: Form Autentikasi */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950 tracking-tight">
                Masuk ke Admin Panel
              </h2>
              <p className="text-xs sm:text-[0.8125rem] text-ink-muted">
                Masukkan kredensial akun pengurus PAC IPNU IPPNU Kecamatan
                Bangsri.
              </p>
            </div>

            {!supabaseReady ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-gold-500/40 bg-gold-100/70 px-4 py-3 text-xs text-forest-950 leading-relaxed">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-emerald-800" />
                <div>
                  <p className="font-bold">Konfigurasi Supabase Belum Aktif</p>
                  <p className="text-ink-muted mt-0.5">
                    Salin berkas <code className="font-mono font-semibold">.env.example</code>{" "}
                    menjadi <code className="font-mono font-semibold">.env.local</code>{" "}
                    lalu isi <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
                    <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>.
                  </p>
                </div>
              </div>
            ) : null}

            <Suspense fallback={<LoginFormSkeleton />}>
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}

