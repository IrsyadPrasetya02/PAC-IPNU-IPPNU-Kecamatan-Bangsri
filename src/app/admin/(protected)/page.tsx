import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Feather,
  Images,
  MapPin,
  Newspaper,
  Plus,
  Settings2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAdminDashboardSummary } from "@/lib/data/admin";
import { formatTanggalIndo } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Dashboard Utama Admin Panel (/admin) — PRD Bagian 5.2:
 * - Ringkasan statistik: Total Karya, Total Kabar, Total Album Dokumentasi, Jumlah Kegiatan Mendatang
 * - Quick Actions untuk membuat Kabar baru, Karya baru, jadwal kegiatan, dan album dokumentasi
 */
export default async function AdminDashboardPage() {
  const summary = await getAdminDashboardSummary();

  const stats = [
    {
      label: "Total Karya Kader",
      value: summary.totalKarya,
      sub:
        summary.draftKarya > 0
          ? `${summary.draftKarya} berstatus Draft`
          : "Seluruh karya terpublikasi",
      href: "/admin/karya",
      icon: Feather,
      accent: "bg-emerald-800 text-gold-400",
    },
    {
      label: "Total Kabar Berita",
      value: summary.totalKabar,
      sub:
        summary.draftKabar > 0
          ? `${summary.draftKabar} berstatus Draft`
          : "Seluruh berita terpublikasi",
      href: "/admin/kabar",
      icon: Newspaper,
      accent: "bg-forest-950 text-gold-400",
    },
    {
      label: "Album Dokumentasi",
      value: summary.totalDokumentasi,
      sub: "Galeri kegiatan tersimpan",
      href: "/admin/dokumentasi",
      icon: Images,
      accent: "bg-gold-500 text-forest-950",
    },
    {
      label: "Kegiatan Mendatang",
      value: summary.upcomingKegiatanCount,
      sub: "Agenda aktif terjadwal",
      href: "/admin/kegiatan",
      icon: CalendarDays,
      accent: "bg-secondary text-emerald-800",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Banner Header & Quick Actions */}
      <div
        className="relative overflow-hidden rounded-[1.5rem] p-6 sm:p-8 text-white border border-white/15 shadow-[var(--shadow-card)]"
        style={{
          background:
            "linear-gradient(108deg, #071F19 0%, #0D3B2E 45%, #135B43 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-dots opacity-50"
        />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="inline-block text-[0.6875rem] font-mono font-bold uppercase tracking-widest text-gold-400">
              Pusat Kendali Konten
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Dashboard Pengurus
            </h1>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl">
              Pantau statistik konten organisasi dan publikasikan kabar, karya
              kader, maupun agenda kegiatan terbaru dengan cepat.
            </p>
          </div>

          {/* Quick Actions (PRD Bagian 5.2) */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/kabar/baru"
              className={cn(
                buttonVariants({ variant: "gold", size: "sm" }),
                "px-4 py-2.5 text-xs"
              )}
            >
              <Plus className="w-4 h-4" />
              <span>Buat Kabar Baru</span>
            </Link>
            <Link
              href="/admin/karya/baru"
              className={cn(
                buttonVariants({ variant: "glass", size: "sm" }),
                "px-4 py-2.5 text-xs"
              )}
            >
              <Plus className="w-4 h-4 text-gold-400" />
              <span>Tulis Karya Baru</span>
            </Link>
            <Link
              href="/admin/kegiatan?create=1"
              className={cn(
                buttonVariants({ variant: "glass", size: "sm" }),
                "px-4 py-2.5 text-xs"
              )}
            >
              <CalendarDays className="w-4 h-4 text-gold-400" />
              <span>Jadwal Kegiatan</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Kartu Statistik Utama */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-[1.25rem] bg-surface border border-line p-5 shadow-[var(--shadow-card)] hover:-translate-y-0.5 hover:border-emerald-800/35 transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-ink-muted">
                  {stat.label}
                </span>
                <span
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                    stat.accent
                  )}
                >
                  <Icon className="w-4 h-4" />
                </span>
              </div>

              <div>
                <span className="block text-3xl font-extrabold text-forest-950 tracking-tight">
                  {stat.value}
                </span>
                <span className="mt-1 flex items-center justify-between text-[0.6875rem] font-semibold text-ink-subtle">
                  <span>{stat.sub}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-800 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Pintasan Pengaturan Profil & Dokumentasi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/admin/profil"
          className="group rounded-2xl bg-surface border border-line p-5 shadow-[var(--shadow-card)] hover:border-emerald-800/35 transition-all flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-xl bg-secondary text-emerald-800 flex items-center justify-center shrink-0">
              <Settings2 className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-forest-950">
                Profil, Visi-Misi & Hero Banner
              </h2>
              <p className="text-xs text-ink-muted">
                Perbarui Tentang Kami, Visi-Misi, foto Hero, serta kontak Footer.
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-emerald-800 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <Link
          href="/admin/dokumentasi?create=1"
          className="group rounded-2xl bg-surface border border-line p-5 shadow-[var(--shadow-card)] hover:border-emerald-800/35 transition-all flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-xl bg-gold-100 text-forest-950 flex items-center justify-center shrink-0">
              <Images className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-forest-950">
                Unggah Album Dokumentasi Baru
              </h2>
              <p className="text-xs text-ink-muted">
                Unggah banyak foto kegiatan sekaligus ke Cloudinary WebP otomatis.
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-emerald-800 shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Ringkasan Aktivitas: Agenda Mendatang & Konten Terakhir */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Agenda Kegiatan Mendatang */}
        <section className="rounded-[1.25rem] bg-surface border border-line p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-forest-950">
              Agenda Kegiatan Terdekat
            </h2>
            <Link
              href="/admin/kegiatan"
              className="text-xs font-bold text-emerald-800 hover:text-forest-950"
            >
              Kelola Semua →
            </Link>
          </div>

          {summary.upcomingKegiatan.length === 0 ? (
            <div className="rounded-xl bg-canvas p-6 text-center space-y-2">
              <p className="text-xs font-semibold text-ink-muted">
                Belum ada jadwal kegiatan mendatang di database.
              </p>
              <Link
                href="/admin/kegiatan?create=1"
                className="inline-block text-xs font-bold text-emerald-800 hover:underline"
              >
                + Tambah Jadwal Kegiatan
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {summary.upcomingKegiatan.map((ev) => (
                <li
                  key={ev.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm font-bold text-forest-950 truncate">
                      {ev.judul}
                    </p>
                    <p className="text-xs text-ink-subtle flex items-center gap-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-emerald-800" />
                      <span className="truncate">{ev.lokasi}</span>
                    </p>
                  </div>
                  <Badge variant="goldSoft" className="shrink-0">
                    {formatTanggalIndo(ev.tanggal, "short")}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Publikasi Karya & Kabar Terbaru */}
        <section className="rounded-[1.25rem] bg-surface border border-line p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-forest-950">
              Karya & Kabar Terakhir
            </h2>
            <div className="flex items-center gap-3 text-xs font-bold">
              <Link
                href="/admin/karya"
                className="text-emerald-800 hover:text-forest-950"
              >
                Karya
              </Link>
              <span className="text-line">•</span>
              <Link
                href="/admin/kabar"
                className="text-emerald-800 hover:text-forest-950"
              >
                Kabar
              </Link>
            </div>
          </div>

          {summary.recentKarya.length === 0 && summary.recentKabar.length === 0 ? (
            <div className="rounded-xl bg-canvas p-6 text-center space-y-2">
              <p className="text-xs font-semibold text-ink-muted">
                Belum ada naskah karya atau berita tersimpan di database.
              </p>
              <div className="flex items-center justify-center gap-3 text-xs font-bold text-emerald-800">
                <Link href="/admin/karya/baru" className="hover:underline">
                  + Tulis Karya
                </Link>
                <span>•</span>
                <Link href="/admin/kabar/baru" className="hover:underline">
                  + Buat Kabar
                </Link>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {summary.recentKabar.slice(0, 2).map((item) => (
                <li
                  key={`kabar-${item.id}`}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-[0.625rem] font-mono font-bold uppercase text-emerald-800">
                      Kabar • {formatTanggalIndo(item.created_at, "short")}
                    </span>
                    <Link
                      href={`/admin/kabar/${item.id}/edit`}
                      className="block text-sm font-bold text-forest-950 hover:text-emerald-800 truncate"
                    >
                      {item.judul}
                    </Link>
                  </div>
                  <Badge variant={item.is_published ? "emerald" : "outline"}>
                    {item.is_published ? "Published" : "Draft"}
                  </Badge>
                </li>
              ))}
              {summary.recentKarya.slice(0, 2).map((item) => (
                <li
                  key={`karya-${item.id}`}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-[0.625rem] font-mono font-bold uppercase text-ink-subtle">
                      Karya ({item.kategori}) • {item.penulis}
                    </span>
                    <Link
                      href={`/admin/karya/${item.id}/edit`}
                      className="block text-sm font-bold text-forest-950 hover:text-emerald-800 truncate"
                    >
                      {item.judul}
                    </Link>
                  </div>
                  <Badge variant={item.is_published ? "emerald" : "outline"}>
                    {item.is_published ? "Published" : "Draft"}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
