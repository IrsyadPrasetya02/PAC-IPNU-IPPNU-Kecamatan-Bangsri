"use server";

import { revalidatePath, updateTag } from "next/cache";
import { sanitizeRichHtml, slugifyText, stripHtmlToPlain } from "@/lib/content";
import { requireAdminUser } from "@/lib/supabase/auth";
import { createAdminServerSupabase } from "@/lib/supabase/server";
import type { KaryaKategori } from "@/types/database";

export interface CrudActionState {
  success?: boolean;
  message?: string;
  error?: string;
  timestamp?: number;
}

const VALID_KATEGORI: ReadonlySet<KaryaKategori> = new Set([
  "Opini",
  "Esai",
  "Artikel",
  "Kolom",
  "Resensi",
]);

function readStr(formData: FormData, key: string): string {
  const val = formData.get(key);
  return typeof val === "string" ? val.trim() : "";
}

async function ensureUniqueSlug(
  table: "karya" | "kabar" | "kegiatan",
  desiredSlug: string,
  excludeId?: string
): Promise<string> {
  const supabase = await createAdminServerSupabase();
  const base = slugifyText(desiredSlug) || `${table}-${Date.now()}`;
  if (!supabase) return base;

  let candidate = base;
  let counter = 2;

  while (counter < 50) {
    let query = supabase.from(table).select("id").eq("slug", candidate);
    if (excludeId) {
      query = query.neq("id", excludeId);
    }
    const { data } = await query.maybeSingle();
    if (!data) {
      return candidate;
    }
    candidate = `${base}-${counter}`;
    counter += 1;
  }

  return `${base}-${Date.now().toString(36)}`;
}

/* ============================================================================
 * 1. MODUL PROFIL & PENGATURAN SITUS (site_settings) — PRD 5.3.1
 * ============================================================================ */
export async function updateSiteSettingsAction(
  _prevState: CrudActionState,
  formData: FormData
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) {
    return { error: "Koneksi Supabase belum aktif." };
  }

  const tentangKami = readStr(formData, "tentang_kami");
  const visi = readStr(formData, "visi");
  const rawMisi = readStr(formData, "misi_json");
  const heroImageUrl =
    readStr(formData, "hero_image_url") || "/images/hero-kegiatan.webp";
  const contactWhatsapp = readStr(formData, "contact_whatsapp");
  const contactEmail = readStr(formData, "contact_email");
  const contactAddress = readStr(formData, "contact_address");

  const socialLinks = {
    whatsapp: readStr(formData, "social_whatsapp"),
    instagram: readStr(formData, "social_instagram"),
    youtube: readStr(formData, "social_youtube"),
    tiktok: readStr(formData, "social_tiktok"),
  };

  if (!tentangKami) {
    return { error: "Paragraf Tentang Kami tidak boleh kosong." };
  }
  if (!visi) {
    return { error: "Teks Visi tidak boleh kosong." };
  }

  let misiList: string[] = [];
  try {
    const parsed = JSON.parse(rawMisi);
    if (Array.isArray(parsed)) {
      misiList = parsed
        .map((item) => (typeof item === "string" ? item.trim() : ""))
        .filter(Boolean);
    }
  } catch {
    return { error: "Format daftar Misi tidak valid." };
  }

  if (misiList.length === 0) {
    return { error: "Minimal terdapat 1 butir Misi organisasi." };
  }

  const { error } = await supabase.from("site_settings").upsert(
    {
      id: 1,
      tentang_kami: tentangKami,
      visi,
      misi: misiList,
      hero_image_url: heroImageUrl,
      contact_whatsapp: contactWhatsapp,
      contact_email: contactEmail,
      contact_address: contactAddress,
      social_links: socialLinks,
    },
    { onConflict: "id" }
  );

  if (error) {
    return { error: `Gagal menyimpan pengaturan situs: ${error.message}` };
  }

  updateTag("site-settings");
  revalidatePath("/admin/profil");
  revalidatePath("/");
  revalidatePath("/tentang-kami");

  return {
    success: true,
    message: "Profil organisasi, Visi-Misi, Hero Banner, dan Kontak berhasil diperbarui.",
    timestamp: Date.now(),
  };
}

/* ============================================================================
 * 2. MODUL KALENDER KEGIATAN (kegiatan) — PRD 5.3.2
 * ============================================================================ */
export async function saveKegiatanAction(
  _prevState: CrudActionState,
  formData: FormData
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) {
    return { error: "Koneksi Supabase belum aktif." };
  }

  const id = readStr(formData, "id");
  const judul = readStr(formData, "judul");
  const tanggal = readStr(formData, "tanggal");
  const waktu = readStr(formData, "waktu") || "08.00 WIB - Selesai";
  const lokasi = readStr(formData, "lokasi");
  const deskripsi = readStr(formData, "deskripsi");

  if (!judul) return { error: "Judul kegiatan wajib diisi." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) {
    return { error: "Tanggal kegiatan wajib dipilih." };
  }
  if (!lokasi) return { error: "Lokasi kegiatan wajib diisi." };

  const slug = await ensureUniqueSlug(
    "kegiatan",
    readStr(formData, "slug") || judul,
    id || undefined
  );

  const payload = { judul, slug, tanggal, waktu, lokasi, deskripsi };

  const { error } = id
    ? await supabase.from("kegiatan").update(payload).eq("id", id)
    : await supabase.from("kegiatan").insert(payload);

  if (error) {
    return { error: `Gagal menyimpan jadwal kegiatan: ${error.message}` };
  }

  updateTag("kegiatan");
  updateTag("dokumentasi");
  revalidatePath("/admin/kegiatan");
  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath(`/kegiatan/${slug}`);

  return {
    success: true,
    message: id
      ? "Jadwal kegiatan berhasil diperbarui."
      : "Agenda kegiatan baru berhasil ditambahkan.",
    timestamp: Date.now(),
  };
}

export async function deleteKegiatanAction(id: string): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { error: "Koneksi Supabase belum aktif." };

  const { error } = await supabase.from("kegiatan").delete().eq("id", id);
  if (error) {
    return { error: `Gagal menghapus kegiatan: ${error.message}` };
  }

  updateTag("kegiatan");
  updateTag("dokumentasi");
  revalidatePath("/admin/kegiatan");
  revalidatePath("/admin/dokumentasi");
  revalidatePath("/admin");
  revalidatePath("/");

  return { success: true, message: "Agenda kegiatan berhasil dihapus." };
}

/* ============================================================================
 * 3. MODUL DOKUMENTASI KEGIATAN (dokumentasi) — PRD 5.3.3
 * ============================================================================ */
export async function saveDokumentasiAction(
  _prevState: CrudActionState,
  formData: FormData
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) {
    return { error: "Koneksi Supabase belum aktif." };
  }

  const id = readStr(formData, "id");
  const kegiatanId = readStr(formData, "kegiatan_id") || null;
  const namaKegiatan = readStr(formData, "nama_kegiatan");
  const tanggalKegiatan = readStr(formData, "tanggal_kegiatan") || null;
  const deskripsi = readStr(formData, "deskripsi");
  const rawPhotos = readStr(formData, "foto_urls_json");
  const rawCover = readStr(formData, "cover_url");

  if (!namaKegiatan) {
    return { error: "Nama kegiatan pada album dokumentasi wajib diisi." };
  }

  let fotoUrls: string[] = [];
  try {
    const parsed = JSON.parse(rawPhotos || "[]");
    if (Array.isArray(parsed)) {
      fotoUrls = parsed
        .map((u) => (typeof u === "string" ? u.trim() : ""))
        .filter(Boolean);
    }
  } catch {
    return { error: "Data daftar foto tidak valid." };
  }

  if (fotoUrls.length === 0) {
    return { error: "Unggah minimal 1 foto dokumentasi kegiatan." };
  }

  const coverUrl =
    rawCover && fotoUrls.includes(rawCover) ? rawCover : fotoUrls[0];

  const payload = {
    kegiatan_id: kegiatanId,
    nama_kegiatan: namaKegiatan,
    tanggal_kegiatan: tanggalKegiatan,
    deskripsi,
    cover_url: coverUrl,
    foto_urls: fotoUrls,
  };

  const { error } = id
    ? await supabase.from("dokumentasi").update(payload).eq("id", id)
    : await supabase.from("dokumentasi").insert(payload);

  if (error) {
    return { error: `Gagal menyimpan album dokumentasi: ${error.message}` };
  }

  updateTag("dokumentasi");
  updateTag("kegiatan");
  revalidatePath("/admin/dokumentasi");
  revalidatePath("/admin");
  revalidatePath("/");

  return {
    success: true,
    message: id
      ? "Album dokumentasi berhasil diperbarui."
      : "Album dokumentasi baru berhasil dibuat.",
    timestamp: Date.now(),
  };
}

export async function deleteDokumentasiAction(
  id: string
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { error: "Koneksi Supabase belum aktif." };

  const { error } = await supabase.from("dokumentasi").delete().eq("id", id);
  if (error) {
    return { error: `Gagal menghapus album dokumentasi: ${error.message}` };
  }

  updateTag("dokumentasi");
  updateTag("kegiatan");
  revalidatePath("/admin/dokumentasi");
  revalidatePath("/admin");
  revalidatePath("/");

  return { success: true, message: "Album dokumentasi berhasil dihapus." };
}

/* ============================================================================
 * 4. MODUL KARYA KADER (karya) — PRD 5.3.4
 * ============================================================================ */
export async function saveKaryaAction(
  _prevState: CrudActionState,
  formData: FormData
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { error: "Koneksi Supabase belum aktif." };

  const id = readStr(formData, "id");
  const judul = readStr(formData, "judul");
  const rawSlug = readStr(formData, "slug") || judul;
  const penulis = readStr(formData, "penulis");
  const kategoriRaw = readStr(formData, "kategori") as KaryaKategori;
  const thumbnailUrl = readStr(formData, "thumbnail_url") || null;
  const isiKonten = sanitizeRichHtml(readStr(formData, "isi_konten"));
  const isPublished = formData.get("is_published") === "true";

  if (!judul) return { error: "Judul karya wajib diisi." };
  if (!penulis) return { error: "Nama penulis wajib diisi." };
  if (!VALID_KATEGORI.has(kategoriRaw)) {
    return { error: "Pilih kategori karya yang valid." };
  }
  if (!stripHtmlToPlain(isiKonten)) {
    return { error: "Isi naskah karya tidak boleh kosong." };
  }

  const slug = await ensureUniqueSlug("karya", rawSlug, id || undefined);

  const payload = {
    judul,
    slug,
    penulis,
    kategori: kategoriRaw,
    thumbnail_url: thumbnailUrl,
    isi_konten: isiKonten,
    is_published: isPublished,
  };

  const { error } = id
    ? await supabase.from("karya").update(payload).eq("id", id)
    : await supabase.from("karya").insert(payload);

  if (error) {
    return { error: `Gagal menyimpan karya: ${error.message}` };
  }

  updateTag("karya");
  updateTag(`karya-${slug}`);
  revalidatePath("/admin/karya");
  revalidatePath("/admin");
  revalidatePath("/karya");
  revalidatePath("/");

  return {
    success: true,
    message: id
      ? "Naskah karya berhasil diperbarui."
      : "Karya kader baru berhasil disimpan.",
    timestamp: Date.now(),
  };
}

export async function toggleKaryaPublishAction(
  id: string,
  slug: string,
  nextPublished: boolean
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { error: "Koneksi Supabase belum aktif." };

  const { error } = await supabase
    .from("karya")
    .update({ is_published: nextPublished })
    .eq("id", id);

  if (error) {
    return { error: `Gagal mengubah status publikasi: ${error.message}` };
  }

  updateTag("karya");
  updateTag(`karya-${slug}`);
  revalidatePath("/admin/karya");
  revalidatePath("/admin");
  revalidatePath("/karya");
  revalidatePath("/");

  return {
    success: true,
    message: nextPublished
      ? "Karya telah dipublikasikan."
      : "Karya dipindahkan ke Draft.",
  };
}

export async function deleteKaryaAction(
  id: string,
  slug: string
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { error: "Koneksi Supabase belum aktif." };

  const { error } = await supabase.from("karya").delete().eq("id", id);
  if (error) {
    return { error: `Gagal menghapus karya: ${error.message}` };
  }

  updateTag("karya");
  updateTag(`karya-${slug}`);
  revalidatePath("/admin/karya");
  revalidatePath("/admin");
  revalidatePath("/karya");
  revalidatePath("/");

  return { success: true, message: "Karya berhasil dihapus." };
}

/* ============================================================================
 * 5. MODUL KABAR BERITA (kabar) — PRD 5.3.5
 * ============================================================================ */
export async function saveKabarAction(
  _prevState: CrudActionState,
  formData: FormData
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { error: "Koneksi Supabase belum aktif." };

  const id = readStr(formData, "id");
  const judul = readStr(formData, "judul");
  const rawSlug = readStr(formData, "slug") || judul;
  const thumbnailUrl = readStr(formData, "thumbnail_url") || null;
  const tanggalBerita = readStr(formData, "tanggal_berita");
  const isiBerita = sanitizeRichHtml(readStr(formData, "isi_berita"));
  const isPublished = formData.get("is_published") === "true";

  if (!judul) return { error: "Judul berita wajib diisi." };
  if (!stripHtmlToPlain(isiBerita)) {
    return { error: "Isi berita tidak boleh kosong." };
  }

  const slug = await ensureUniqueSlug("kabar", rawSlug, id || undefined);

  const payload: Record<string, unknown> = {
    judul,
    slug,
    thumbnail_url: thumbnailUrl,
    isi_berita: isiBerita,
    is_published: isPublished,
  };

  if (/^\d{4}-\d{2}-\d{2}$/.test(tanggalBerita)) {
    payload.created_at = `${tanggalBerita}T08:00:00+07:00`;
  }

  const { error } = id
    ? await supabase.from("kabar").update(payload).eq("id", id)
    : await supabase.from("kabar").insert(payload);

  if (error) {
    return { error: `Gagal menyimpan berita: ${error.message}` };
  }

  updateTag("kabar");
  updateTag(`kabar-${slug}`);
  revalidatePath("/admin/kabar");
  revalidatePath("/admin");
  revalidatePath("/kabar");
  revalidatePath("/");

  return {
    success: true,
    message: id
      ? "Berita berhasil diperbarui."
      : "Kabar berita baru berhasil disimpan.",
    timestamp: Date.now(),
  };
}

export async function toggleKabarPublishAction(
  id: string,
  slug: string,
  nextPublished: boolean
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { error: "Koneksi Supabase belum aktif." };

  const { error } = await supabase
    .from("kabar")
    .update({ is_published: nextPublished })
    .eq("id", id);

  if (error) {
    return { error: `Gagal mengubah status publikasi berita: ${error.message}` };
  }

  updateTag("kabar");
  updateTag(`kabar-${slug}`);
  revalidatePath("/admin/kabar");
  revalidatePath("/admin");
  revalidatePath("/kabar");
  revalidatePath("/");

  return {
    success: true,
    message: nextPublished
      ? "Berita telah dipublikasikan."
      : "Berita dipindahkan ke Draft.",
  };
}

export async function deleteKabarAction(
  id: string,
  slug: string
): Promise<CrudActionState> {
  await requireAdminUser();
  const supabase = await createAdminServerSupabase();
  if (!supabase) return { error: "Koneksi Supabase belum aktif." };

  const { error } = await supabase.from("kabar").delete().eq("id", id);
  if (error) {
    return { error: `Gagal menghapus berita: ${error.message}` };
  }

  updateTag("kabar");
  updateTag(`kabar-${slug}`);
  revalidatePath("/admin/kabar");
  revalidatePath("/admin");
  revalidatePath("/kabar");
  revalidatePath("/");

  return { success: true, message: "Berita berhasil dihapus." };
}

