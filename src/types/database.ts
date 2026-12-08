export type KaryaKategori = "Opini" | "Esai" | "Artikel" | "Kolom" | "Resensi";

export interface SocialLinks {
  whatsapp?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
}

export interface SiteSettings {
  id: number;
  tentang_kami: string;
  visi: string;
  misi: string[];
  hero_image_url: string | null;
  contact_whatsapp: string | null;
  contact_email: string | null;
  contact_address: string | null;
  social_links: SocialLinks;
  updated_at: string;
}

export interface Kegiatan {
  id: string;
  judul: string;
  slug?: string | null;
  tanggal: string; // YYYY-MM-DD
  waktu: string;
  lokasi: string;
  deskripsi: string;
  created_at: string;
}

export interface Dokumentasi {
  id: string;
  kegiatan_id?: string | null;
  nama_kegiatan: string;
  tanggal_kegiatan: string | null;
  deskripsi?: string | null;
  cover_url: string;
  foto_urls: string[];
  created_at: string;
  /** Slug/target kegiatan terkait (diisi otomatis pada layer pembacaan publik) */
  kegiatan_target?: string | null;
}

export interface Karya {
  id: string;
  judul: string;
  slug: string;
  penulis: string;
  kategori: KaryaKategori;
  thumbnail_url: string | null;
  isi_konten: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Kabar {
  id: string;
  judul: string;
  slug: string;
  thumbnail_url: string | null;
  isi_berita: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  tentang_kami:
    "Pimpinan Anak Cabang Ikatan Pelajar Nahdlatul Ulama dan Ikatan Pelajar Putri Nahdlatul Ulama (PAC IPNU IPPNU) Kecamatan Bangsri merupakan pusat kaderisasi, wadah literasi kader, arsip dokumentasi kegiatan, serta media komunikasi pelajar NU di seluruh ranting dan komisariat se-Kecamatan Bangsri.",
  visi: "Mewujudkan pelajar yang aktif, interaktif dalam berkomunikasi dan berkolaborasi untuk mewujudkan kader militan yang bertanggungjawab.",
  misi: [
    "Pendampingan kaderisasi yang terstruktur bagi seluruh pelajar di ranting dan komisariat.",
    "Optimalisasi komunikasi yang aktif dan terbuka untuk mendukung kreativitas kader.",
    "Penguatan kualitas kegiatan yang menarik untuk meningkatkan daya tarik pelajar.",
  ],
  hero_image_url: "/images/hero-kegiatan.webp",
  contact_whatsapp: "+62 812-3456-7890 (IPNU)  •  +62 857-9876-5432 (IPPNU)",
  contact_email: "pacipnuippnubangsri@gmail.com",
  contact_address: "Kecamatan Bangsri, Jepara, Jawa Tengah",
  social_links: {
    whatsapp: "https://wa.me/6281234567890",
    instagram: "https://instagram.com/pacipnuippnubangsri",
    youtube: "https://youtube.com",
    tiktok: "https://tiktok.com",
  },
  updated_at: "2026-12-01T00:00:00.000Z",
};

