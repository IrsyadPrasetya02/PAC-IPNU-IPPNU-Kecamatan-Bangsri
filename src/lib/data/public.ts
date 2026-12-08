import { cacheLife, cacheTag } from "next/cache";
import { slugifyText } from "@/lib/content";
import { getKegiatanSlugOrId } from "@/lib/kegiatan-routing";
import { createPublicSupabase } from "@/lib/supabase/server";
import type { Dokumentasi, Kabar, Karya, Kegiatan } from "@/types/database";
import {
  SEED_DOKUMENTASI,
  SEED_KABAR,
  SEED_KARYA,
  SEED_KEGIATAN,
} from "./seed";

export interface KegiatanDetailBundle {
  kegiatan: Kegiatan;
  canonicalSlug: string;
  albums: Dokumentasi[];
  allPhotos: string[];
  coverUrl: string | null;
}

function findMatchingKegiatanForAlbum(
  album: Dokumentasi,
  kegiatanList: Kegiatan[]
): Kegiatan | undefined {
  if (album.kegiatan_id) {
    const byId = kegiatanList.find((k) => k.id === album.kegiatan_id);
    if (byId) return byId;
  }

  const normAlbum = album.nama_kegiatan.trim().toLowerCase();
  const byTitle = kegiatanList.find(
    (k) => k.judul.trim().toLowerCase() === normAlbum
  );
  if (byTitle) return byTitle;

  if (album.tanggal_kegiatan) {
    const byDate = kegiatanList.find(
      (k) => k.tanggal.slice(0, 10) === album.tanggal_kegiatan?.slice(0, 10)
    );
    if (byDate) return byDate;
  }

  return undefined;
}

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
  cacheTag("dokumentasi", "kegiatan");

  const supabase = createPublicSupabase();
  const kegiatanList = await getKegiatanList();

  let rawAlbums: Dokumentasi[] = SEED_DOKUMENTASI;

  if (supabase) {
    const { data, error } = await supabase
      .from("dokumentasi")
      .select("*")
      .order("tanggal_kegiatan", { ascending: false });

    if (!error && data && data.length > 0) {
      rawAlbums = data.map((row) => ({
        ...row,
        foto_urls: Array.isArray(row.foto_urls) ? row.foto_urls : [],
      })) as Dokumentasi[];
    }
  }

  return rawAlbums.map((album) => {
    const matched = findMatchingKegiatanForAlbum(album, kegiatanList);
    return {
      ...album,
      kegiatan_target: matched
        ? getKegiatanSlugOrId(matched)
        : `album-${album.id}`,
    };
  });
}

/**
 * Mengambil detail lengkap satu Kegiatan beserta seluruh album Dokumentasi yang terelasi.
 * Mendukung pencocokan via slug, UUID id, maupun fallback `album-<id>` bila album mandiri.
 */
export async function getKegiatanDetailByParam(
  param: string
): Promise<KegiatanDetailBundle | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("kegiatan", "dokumentasi", `kegiatan-${param}`);

  const [kegiatanList, dokumentasiList] = await Promise.all([
    getKegiatanList(),
    getDokumentasiList(),
  ]);

  // Jika diakses melalui fallback /kegiatan/album-<id>
  if (param.startsWith("album-")) {
    const albumId = param.slice(6);
    const targetAlbum = dokumentasiList.find((d) => d.id === albumId);
    if (!targetAlbum) return null;

    const linkedKegiatan = findMatchingKegiatanForAlbum(
      targetAlbum,
      kegiatanList
    );

    if (linkedKegiatan) {
      return buildBundleForKegiatan(linkedKegiatan, dokumentasiList);
    }

    const syntheticKegiatan: Kegiatan = {
      id: targetAlbum.id,
      judul: targetAlbum.nama_kegiatan,
      slug: `album-${targetAlbum.id}`,
      tanggal:
        targetAlbum.tanggal_kegiatan ||
        targetAlbum.created_at.slice(0, 10),
      waktu: "Selesai Terlaksana",
      lokasi: "Kecamatan Bangsri, Jepara",
      deskripsi:
        targetAlbum.deskripsi ||
        `Dokumentasi kegiatan ${targetAlbum.nama_kegiatan} yang diselenggarakan oleh PAC IPNU IPPNU Kecamatan Bangsri.`,
      created_at: targetAlbum.created_at,
    };

    const photos = collectUniquePhotos([targetAlbum]);
    return {
      kegiatan: syntheticKegiatan,
      canonicalSlug: `album-${targetAlbum.id}`,
      albums: [targetAlbum],
      allPhotos: photos,
      coverUrl: targetAlbum.cover_url || photos[0] || null,
    };
  }

  const matchedKegiatan = kegiatanList.find((k) => {
    if (k.id === param) return true;
    if (k.slug && k.slug === param) return true;
    if (getKegiatanSlugOrId(k) === param) return true;
    if (slugifyText(k.judul) === param) return true;
    return false;
  });

  if (!matchedKegiatan) {
    return null;
  }

  return buildBundleForKegiatan(matchedKegiatan, dokumentasiList);
}

function collectUniquePhotos(albums: Dokumentasi[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const album of albums) {
    if (album.cover_url && !seen.has(album.cover_url)) {
      seen.add(album.cover_url);
      result.push(album.cover_url);
    }
    for (const url of album.foto_urls) {
      if (url && !seen.has(url)) {
        seen.add(url);
        result.push(url);
      }
    }
  }
  return result;
}

function buildBundleForKegiatan(
  kegiatan: Kegiatan,
  dokumentasiList: Dokumentasi[]
): KegiatanDetailBundle {
  const relatedAlbums = dokumentasiList.filter((album) => {
    if (album.kegiatan_id) {
      return album.kegiatan_id === kegiatan.id;
    }
    return (
      album.nama_kegiatan.trim().toLowerCase() ===
        kegiatan.judul.trim().toLowerCase() ||
      (Boolean(album.tanggal_kegiatan) &&
        album.tanggal_kegiatan?.slice(0, 10) === kegiatan.tanggal.slice(0, 10))
    );
  });

  const allPhotos = collectUniquePhotos(relatedAlbums);
  const coverUrl = relatedAlbums[0]?.cover_url || allPhotos[0] || null;

  return {
    kegiatan,
    canonicalSlug: getKegiatanSlugOrId(kegiatan),
    albums: relatedAlbums,
    allPhotos,
    coverUrl,
  };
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

