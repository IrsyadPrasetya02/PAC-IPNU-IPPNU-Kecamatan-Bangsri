import { optimizeCloudinaryUrl } from "@/lib/cloudinary";

export const SITE_NAME = "PAC IPNU IPPNU Kecamatan Bangsri";
export const SITE_SHORT_NAME = "PAC IPNU IPPNU Bangsri";
export const DEFAULT_OG_IMAGE = "/images/hero-kegiatan.webp";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && raw.startsWith("http")) {
    return raw.replace(/\/+$/, "");
  }
  return "http://localhost:3000";
}

/**
 * Membangun URL gambar Open Graph standar 1200x630 (rasio 1.91:1)
 * optimal untuk pratinjau WhatsApp, Telegram, Facebook, dan X/Twitter.
 */
export function buildOgImageUrl(url: string | null | undefined): string {
  if (!url) return DEFAULT_OG_IMAGE;
  if (!url.includes("res.cloudinary.com")) {
    return url;
  }

  // Untuk crawler Open Graph (WhatsApp/Facebook), paksa format jpg + 1200x630 crop rapi
  const ogTransform = "f_jpg,q_auto:good,w_1200,h_630,c_fill,g_auto";
  if (url.includes("/upload/")) {
    const clean = url.replace(/\/upload\/[^/]+\//, "/upload/");
    return clean.replace("/upload/", `/upload/${ogTransform}/`);
  }

  return optimizeCloudinaryUrl(url, { width: 1200 });
}

