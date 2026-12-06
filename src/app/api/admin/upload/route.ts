import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { getAdminUser } from "@/lib/supabase/auth";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

function isPlaceholder(value: string | undefined, marker: string): boolean {
  return !value || value.includes(marker);
}

/**
 * POST /api/admin/upload
 * Endpoint terproteksi khusus pengurus terautentikasi untuk mengunggah foto ke Cloudinary.
 * Mendukung Signed Upload (CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET)
 * maupun Unsigned Upload Preset (NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET).
 */
export async function POST(request: Request) {
  const adminUser = await getAdminUser();
  if (!adminUser) {
    return NextResponse.json(
      { error: "Sesi tidak terautentikasi. Silakan login kembali." },
      { status: 401 }
    );
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (isPlaceholder(cloudName, "YOUR_CLOUD_NAME")) {
    return NextResponse.json(
      {
        error:
          "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME belum diatur pada .env.local.",
      },
      { status: 500 }
    );
  }

  let incomingForm: FormData;
  try {
    incomingForm = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Format permintaan unggahan tidak valid." },
      { status: 400 }
    );
  }

  const file = incomingForm.get("file");
  const rawFolder = incomingForm.get("folder");
  const folder =
    typeof rawFolder === "string" && /^[a-zA-Z0-9/_-]+$/.test(rawFolder)
      ? rawFolder
      : "pac-ipnu-ippnu-bangsri";

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Berkas gambar tidak ditemukan." },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      {
        error:
          "Format gambar tidak didukung. Gunakan JPG, PNG, WebP, AVIF, atau GIF.",
      },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Ukuran gambar maksimal 10 MB per berkas." },
      { status: 400 }
    );
  }

  const cloudinaryForm = new FormData();
  cloudinaryForm.append("file", file);
  cloudinaryForm.append("folder", folder);

  const canUseSignedUpload =
    !isPlaceholder(apiKey, "YOUR_CLOUDINARY_API_KEY") &&
    !isPlaceholder(apiSecret, "YOUR_CLOUDINARY_API_SECRET");

  if (canUseSignedUpload) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const paramsToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
    const signature = createHash("sha1").update(paramsToSign).digest("hex");

    cloudinaryForm.append("api_key", apiKey!);
    cloudinaryForm.append("timestamp", timestamp);
    cloudinaryForm.append("signature", signature);
  } else if (uploadPreset && !uploadPreset.includes("YOUR_")) {
    cloudinaryForm.append("upload_preset", uploadPreset);
  } else {
    return NextResponse.json(
      {
        error:
          "Konfigurasi Cloudinary belum lengkap. Isi CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET atau NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET di .env.local.",
      },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: cloudinaryForm,
      }
    );

    if (!res.ok) {
      const detail = await res.text();
      return NextResponse.json(
        { error: `Cloudinary menolak unggahan: ${detail.slice(0, 180)}` },
        { status: 502 }
      );
    }

    const payload = (await res.json()) as { secure_url?: string };
    if (!payload.secure_url) {
      return NextResponse.json(
        { error: "Respons Cloudinary tidak menyertakan secure_url." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      url: optimizeCloudinaryUrl(payload.secure_url),
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghubungi layanan Cloudinary. Periksa koneksi jaringan." },
      { status: 502 }
    );
  }
}

