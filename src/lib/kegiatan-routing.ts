import { slugifyText } from "@/lib/content";
import type { Dokumentasi, Kegiatan } from "@/types/database";

/**
 * Mengembalikan parameter slug/id kanonis untuk sebuah Kegiatan.
 */
export function getKegiatanSlugOrId(
  kegiatan: Pick<Kegiatan, "id" | "judul" | "slug">
): string {
  if (kegiatan.slug && kegiatan.slug.trim()) {
    return kegiatan.slug.trim();
  }
  const generated = slugifyText(kegiatan.judul);
  return generated ? `${generated}-${kegiatan.id.slice(0, 6)}` : kegiatan.id;
}

/**
 * Mengembalikan URL halaman Detail Kegiatan (/kegiatan/[slug]) dari objek Kegiatan.
 */
export function getKegiatanHref(
  kegiatan: Pick<Kegiatan, "id" | "judul" | "slug">
): string {
  return `/kegiatan/${getKegiatanSlugOrId(kegiatan)}`;
}

/**
 * Mengembalikan URL halaman Detail Kegiatan (/kegiatan/[slug]) dari kartu Dokumentasi.
 */
export function getDokumentasiHref(
  album: Pick<Dokumentasi, "id" | "kegiatan_id" | "kegiatan_target">
): string {
  if (album.kegiatan_target) {
    return `/kegiatan/${album.kegiatan_target}`;
  }
  if (album.kegiatan_id) {
    return `/kegiatan/${album.kegiatan_id}`;
  }
  return `/kegiatan/album-${album.id}`;
}

