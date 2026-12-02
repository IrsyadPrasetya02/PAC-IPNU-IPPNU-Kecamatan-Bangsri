import { cacheLife, cacheTag } from "next/cache";
import { createPublicSupabase } from "@/lib/supabase/server";
import type { Dokumentasi, Kabar, Karya, Kegiatan } from "@/types/database";
import {
  SEED_DOKUMENTASI,
  SEED_KABAR,
  SEED_KARYA,
  SEED_KEGIATAN,
} from "./seed";

export async function getKegiatanList(): Promise<Kegiatan[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("kegiatan");

  const supabase = createPublicSupabase();
  if (!supabase) return SEED_KEGIATAN;

  const { data, error } = await supabase
    .from("kegiatan")
    .select("*")
    .order("tanggal", { ascending: true });

  if (error || !data || data.length === 0) {
    return SEED_KEGIATAN;
  }

  return data as Kegiatan[];
}

export async function getDokumentasiList(): Promise<Dokumentasi[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("dokumentasi");

  const supabase = createPublicSupabase();
  if (!supabase) return SEED_DOKUMENTASI;

  const { data, error } = await supabase
    .from("dokumentasi")
    .select("*")
    .order("tanggal_kegiatan", { ascending: false });

  if (error || !data || data.length === 0) {
    return SEED_DOKUMENTASI;
  }

  return data.map((row) => ({
    ...row,
    foto_urls: Array.isArray(row.foto_urls) ? row.foto_urls : [],
  })) as Dokumentasi[];
}

export async function getLatestKarya(limit = 3): Promise<Karya[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("karya");

  const supabase = createPublicSupabase();
  if (!supabase) return SEED_KARYA.slice(0, limit);

  const { data, error } = await supabase
    .from("karya")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !data || data.length === 0) {
    return SEED_KARYA.slice(0, limit);
  }

  return data as Karya[];
}

export async function getLatestKabar(limit = 3): Promise<Kabar[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("kabar");

  const supabase = createPublicSupabase();
  if (!supabase) return SEED_KABAR.slice(0, limit);

  const { data, error } = await supabase
    .from("kabar")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !data || data.length === 0) {
    return SEED_KABAR.slice(0, limit);
  }

  return data as Kabar[];
}

export async function getAllKarya(): Promise<Karya[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("karya");

  const supabase = createPublicSupabase();
  if (!supabase) return SEED_KARYA;

  const { data, error } = await supabase
    .from("karya")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return SEED_KARYA;
  }

  return data as Karya[];
}

export async function getKaryaBySlug(slug: string): Promise<Karya | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("karya", `karya-${slug}`);

  const supabase = createPublicSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("karya")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (!error && data) {
      return data as Karya;
    }
  }

  return SEED_KARYA.find((item) => item.slug === slug) ?? null;
}

export async function getAllKabar(): Promise<Kabar[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("kabar");

  const supabase = createPublicSupabase();
  if (!supabase) return SEED_KABAR;

  const { data, error } = await supabase
    .from("kabar")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return SEED_KABAR;
  }

  return data as Kabar[];
}

export async function getKabarBySlug(slug: string): Promise<Kabar | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("kabar", `kabar-${slug}`);

  const supabase = createPublicSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("kabar")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (!error && data) {
      return data as Kabar;
    }
  }

  return SEED_KABAR.find((item) => item.slug === slug) ?? null;
}

