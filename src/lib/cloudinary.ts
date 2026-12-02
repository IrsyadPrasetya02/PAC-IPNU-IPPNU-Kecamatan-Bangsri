/**
 * Helper utilitas Cloudinary untuk optimasi URL gambar otomatis ke WebP (f_auto, q_auto)
 * serta upload gambar dari Admin Panel sesuai PRD Bagian 7.1.
 */

export function isCloudinaryConfigured(): boolean {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  return Boolean(cloudName && !cloudName.includes("YOUR_CLOUD_NAME"));
}

/**
 * Menyisipkan transformasi otomatis `f_auto,q_auto` pada URL Cloudinary
 * agar foto disajikan ringan dalam format WebP/AVIF.
 */
export function optimizeCloudinaryUrl(
  url: string | null | undefined,
  options?: { width?: number }
): string {
  if (!url) return "/images/hero-kegiatan.webp";
  if (!url.includes("res.cloudinary.com")) return url;

  const transforms = ["f_auto", "q_auto"];
  if (options?.width) {
    transforms.push(`w_${options.width}`, "c_limit");
  }
  const transformSegment = transforms.join(",");

  if (url.includes("/upload/f_auto")) {
    return url;
  }
  return url.replace("/upload/", `/upload/${transformSegment}/`);
}

/**
 * Upload file gambar ke Cloudinary menggunakan Unsigned Upload Preset
 * (atau dapat dipanggil melalui API route terproteksi di Fase 3).
 */
export async function uploadImageToCloudinary(
  file: File,
  folder = "pac-ipnu-ippnu-bangsri"
): Promise<string> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset || cloudName.includes("YOUR_CLOUD_NAME")) {
    throw new Error(
      "Konfigurasi Cloudinary (NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME / UPLOAD_PRESET) belum diatur di .env.local"
    );
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gagal mengunggah gambar ke Cloudinary: ${errText}`);
  }

  const result = (await response.json()) as { secure_url: string };
  return optimizeCloudinaryUrl(result.secure_url);
}

