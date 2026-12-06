import { createAdminServerSupabase } from "@/lib/supabase/server";
import { requireAdminUser } from "@/lib/supabase/auth";
import {
  DEFAULT_SITE_SETTINGS,
  type Dokumentasi,
  type Kabar,
  type Karya,
  type Kegiatan,
  type SiteSettings,
} from "@/types/database";

export interface AdminDashboardSummary {
  totalKarya: number;
  draftKarya: number;
  totalKabar: number;
  draftKabar: number;
  totalDokumentasi: number;
  upcomingKegiatanCount: number;
  upcomingKegiatan: Kegiatan[];
  recentKarya: Karya[];
  recentKabar: Kabar[];
}

function getTodayWibIso(): string {
  // Waktu hari ini pada zona WIB (Asia/Jakarta, UTC+7) dalam format YYYY-MM-DD
  const now = new Date();
  const wibMs = now.getTime() + 7 * 60 * 60 * 1000;
  return new Date(wibMs).toISOString().slice(0, 10);
}

export async function getAdminSiteSettings(): Promise<SiteSettings> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return DEFAULT_SITE_SETTINGS;

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) {
    return DEFAULT_SITE_SETTINGS;
  }

  return {
    ...DEFAULT_SITE_SETTINGS,
    ...data,
    misi: Array.isArray(data.misi) ? data.misi : DEFAULT_SITE_SETTINGS.misi,
    social_links:
      data.social_links && typeof data.social_links === "object"
        ? data.social_links
        : DEFAULT_SITE_SETTINGS.social_links,
  };
}

export async function getAdminKegiatanList(): Promise<{
  items: Kegiatan[];
  todayIso: string;
}> {
  await requireAdminUser();
  const todayIso = getTodayWibIso();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { items: [], todayIso };

  const { data } = await supabase
    .from("kegiatan")
    .select("*")
    .order("tanggal", { ascending: true });

  return {
    items: (data as Kegiatan[]) ?? [],
    todayIso,
  };
}

export async function getAdminDokumentasiList(): Promise<Dokumentasi[]> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return [];

  const { data } = await supabase
    .from("dokumentasi")
    .select("*")
    .order("tanggal_kegiatan", { ascending: false })
    .order("created_at", { ascending: false });

  if (!data) return [];

  return data.map((row) => ({
    ...row,
    foto_urls: Array.isArray(row.foto_urls) ? row.foto_urls : [],
  })) as Dokumentasi[];
}

export async function getAdminKaryaList(): Promise<Karya[]> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return [];

  const { data } = await supabase
    .from("karya")
    .select("*")
    .order("created_at", { ascending: false });

  return (data as Karya[]) ?? [];
}

export async function getAdminKaryaById(id: string): Promise<Karya | null> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("karya")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;
  return data as Karya;
}

export async function getAdminKabarList(): Promise<Kabar[]> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return [];

  const { data } = await supabase
    .from("kabar")
    .select("*")
    .order("created_at", { ascending: false });

  return (data as Kabar[]) ?? [];
}

export async function getAdminKabarById(id: string): Promise<Kabar | null> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("kabar")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;
  return data as Kabar;
}

export async function getAdminDashboardSummary(): Promise<AdminDashboardSummary> {
  await requireAdminUser();
  const todayIso = getTodayWibIso();
  const supabase = await createAdminServerSupabase();

  if (!supabase) {
    return {
      totalKarya: 0,
      draftKarya: 0,
      totalKabar: 0,
      draftKabar: 0,
      totalDokumentasi: 0,
      upcomingKegiatanCount: 0,
      upcomingKegiatan: [],
      recentKarya: [],
      recentKabar: [],
    };
  }

  // Eksekusi paralel seluruh ringkasan statistik & daftar terbaru (eliminasi waterfall)
  const [
    karyaCountRes,
    karyaDraftRes,
    kabarCountRes,
    kabarDraftRes,
    dokCountRes,
    upcomingCountRes,
    upcomingListRes,
    recentKaryaRes,
    recentKabarRes,
  ] = await Promise.all([
    supabase.from("karya").select("id", { count: "exact", head: true }),
    supabase
      .from("karya")
      .select("id", { count: "exact", head: true })
      .eq("is_published", false),
    supabase.from("kabar").select("id", { count: "exact", head: true }),
    supabase
      .from("kabar")
      .select("id", { count: "exact", head: true })
      .eq("is_published", false),
    supabase.from("dokumentasi").select("id", { count: "exact", head: true }),
    supabase
      .from("kegiatan")
      .select("id", { count: "exact", head: true })
      .gte("tanggal", todayIso),
    supabase
      .from("kegiatan")
      .select("*")
      .gte("tanggal", todayIso)
      .order("tanggal", { ascending: true })
      .limit(4),
    supabase
      .from("karya")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(4),
    supabase
      .from("kabar")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(4),
  ]);

  return {
    totalKarya: karyaCountRes.count ?? 0,
    draftKarya: karyaDraftRes.count ?? 0,
    totalKabar: kabarCountRes.count ?? 0,
    draftKabar: kabarDraftRes.count ?? 0,
    totalDokumentasi: dokCountRes.count ?? 0,
    upcomingKegiatanCount: upcomingCountRes.count ?? 0,
    upcomingKegiatan: (upcomingListRes.data as Kegiatan[]) ?? [],
    recentKarya: (recentKaryaRes.data as Karya[]) ?? [],
    recentKabar: (recentKabarRes.data as Kabar[]) ?? [],
  };
}

