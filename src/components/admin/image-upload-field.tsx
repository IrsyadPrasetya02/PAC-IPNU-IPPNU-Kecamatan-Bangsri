"use client";

import { useId, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  ImagePlus,
  Link2,
  Loader2,
  Star,
  Trash2,
  UploadCloud,
} from "lucide-react";

export async function uploadFileViaAdminApi(
  file: File,
  folder = "pac-ipnu-ippnu-bangsri"
): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const response = await fetch("/api/admin/upload", {
    method: "POST",
    body: formData,
  });

  const data = (await response.json().catch(() => ({}))) as {
    url?: string;
    error?: string;
  };

  if (!response.ok || !data.url) {
    throw new Error(
      data.error || "Gagal mengunggah gambar ke Cloudinary."
    );
  }

  return data.url;
}

interface ImageUploadFieldProps {
  name: string;
  label: string;
  defaultValue?: string | null;
  folder?: string;
  helperText?: string;
}

/**
 * Komponen Upload Gambar Tunggal (Hero Banner, Thumbnail Karya, Thumbnail Kabar)
 * Mendukung upload langsung ke Cloudinary (/api/admin/upload) maupun input URL manual.
 */
export function ImageUploadField({
  name,
  label,
  defaultValue = "",
  folder = "pac-ipnu-ippnu-bangsri",
  helperText = "Format JPG, PNG, WebP, atau AVIF (maks. 10 MB). Otomatis dioptimasi ke WebP.",
}: ImageUploadFieldProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState<string>(defaultValue ?? "");
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showManualUrl, setShowManualUrl] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setIsUploading(true);
    try {
      const uploadedUrl = await uploadFileViaAdminApi(file, folder);
      setUrl(uploadedUrl);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Gagal mengunggah gambar."
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="block text-xs sm:text-[0.8125rem] font-bold text-forest-950"
        >
          {label}
        </label>
        <button
          type="button"
          onClick={() => setShowManualUrl((prev) => !prev)}
          className="inline-flex items-center gap-1 text-[0.6875rem] font-semibold text-emerald-800 hover:text-forest-950 cursor-pointer"
        >
          <Link2 className="w-3 h-3" />
          <span>{showManualUrl ? "Tutup Input URL" : "Tempel URL Manual"}</span>
        </button>
      </div>

      <input type="hidden" name={name} value={url} />

      <div className="rounded-2xl border border-line bg-canvas/60 p-3.5 space-y-3">
        {url ? (
          <div className="relative w-full aspect-[16/9] max-h-56 rounded-xl overflow-hidden bg-forest-950 border border-line">
            {/* Menggunakan <img> agar pratinjau URL eksternal maupun lokal selalu tampil instan */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url}
              alt="Pratinjau gambar"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="inline-flex items-center gap-1.5 rounded-full bg-forest-950/85 hover:bg-emerald-800 text-white px-3 py-1.5 text-xs font-bold backdrop-blur-xs transition-colors cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5 text-gold-400" />
                <span>Ganti Foto</span>
              </button>
              <button
                type="button"
                onClick={() => setUrl("")}
                disabled={isUploading}
                aria-label="Hapus gambar"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-600/90 hover:bg-red-700 text-white transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="w-full rounded-xl border-2 border-dashed border-emerald-800/25 hover:border-emerald-800/60 bg-surface/80 hover:bg-surface py-7 px-4 flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer disabled:opacity-60"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin text-emerald-800" />
                <span className="text-xs font-bold text-forest-950">
                  Mengunggah ke Cloudinary...
                </span>
              </>
            ) : (
              <>
                <span className="w-10 h-10 rounded-full bg-secondary text-emerald-800 flex items-center justify-center">
                  <ImagePlus className="w-5 h-5" />
                </span>
                <span className="text-xs sm:text-[0.8125rem] font-bold text-forest-950">
                  Klik untuk Pilih & Unggah Gambar
                </span>
                <span className="text-[0.6875rem] text-ink-subtle max-w-sm">
                  {helperText}
                </span>
              </>
            )}
          </button>
        )}

        <input
          id={inputId}
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          onChange={handleFileChange}
          className="sr-only"
        />

        {showManualUrl ? (
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://res.cloudinary.com/... atau /images/..."
            className="w-full rounded-xl border border-line bg-surface px-3.5 py-2 text-xs text-forest-950 placeholder:text-ink-subtle/70 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
          />
        ) : null}

        {errorMsg ? (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface MultiImageUploadFieldProps {
  photosName: string;
  coverName: string;
  defaultPhotos?: string[];
  defaultCover?: string;
  folder?: string;
}

/**
 * Komponen Multiple Image Upload khusus Album Dokumentasi Kegiatan (PRD Bagian 5.3.3):
 * - Unggah banyak foto sekaligus ke Cloudinary
 * - Pilih salah satu foto sebagai Cover Utama
 * - Hapus foto tertentu dari album
 */
export function MultiImageUploadField({
  photosName,
  coverName,
  defaultPhotos = [],
  defaultCover = "",
  folder = "pac-ipnu-ippnu-bangsri/dokumentasi",
}: MultiImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photos, setPhotos] = useState<string[]>(defaultPhotos);
  const [coverUrl, setCoverUrl] = useState<string>(
    defaultCover || defaultPhotos[0] || ""
  );
  const [uploadingCount, setUploadingCount] = useState(0);
  const [manualInput, setManualInput] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleMultipleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const fileList = e.target.files ? Array.from(e.target.files) : [];
    if (fileList.length === 0) return;

    setErrorMsg(null);
    setUploadingCount(fileList.length);

    try {
      const uploadedUrls: string[] = [];
      for (const file of fileList) {
        const u = await uploadFileViaAdminApi(file, folder);
        uploadedUrls.push(u);
      }

      setPhotos((prev) => {
        const merged = [...prev, ...uploadedUrls];
        if (!coverUrl && merged.length > 0) {
          setCoverUrl(merged[0]);
        }
        return merged;
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Sebagian foto gagal diunggah ke Cloudinary."
      );
    } finally {
      setUploadingCount(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function handleRemovePhoto(targetIdx: number) {
    setPhotos((prev) => {
      const removedUrl = prev[targetIdx];
      const next = prev.filter((_, idx) => idx !== targetIdx);
      if (coverUrl === removedUrl) {
        setCoverUrl(next[0] ?? "");
      }
      return next;
    });
  }

  function handleAddManualUrl() {
    const trimmed = manualInput.trim();
    if (!trimmed) return;
    setPhotos((prev) => {
      const next = [...prev, trimmed];
      if (!coverUrl) setCoverUrl(trimmed);
      return next;
    });
    setManualInput("");
  }

  const effectiveCover = coverUrl || photos[0] || "";

  return (
    <div className="space-y-3">
      <input
        type="hidden"
        name={photosName}
        value={JSON.stringify(photos)}
      />
      <input type="hidden" name={coverName} value={effectiveCover} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-[0.8125rem] font-bold text-forest-950">
          Daftar Foto Dokumentasi ({photos.length} foto)
        </span>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadingCount > 0}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800 hover:bg-forest-950 text-white px-4 py-2 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
        >
          {uploadingCount > 0 ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-gold-400" />
              <span>Mengunggah {uploadingCount} foto...</span>
            </>
          ) : (
            <>
              <UploadCloud className="w-3.5 h-3.5 text-gold-400" />
              <span>Unggah Banyak Foto</span>
            </>
          )}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
        onChange={handleMultipleFiles}
        className="sr-only"
      />

      {photos.length === 0 ? (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadingCount > 0}
          className="w-full rounded-2xl border-2 border-dashed border-emerald-800/25 hover:border-emerald-800/60 bg-canvas/60 py-8 px-4 flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer"
        >
          <span className="w-10 h-10 rounded-full bg-secondary text-emerald-800 flex items-center justify-center">
            <ImagePlus className="w-5 h-5" />
          </span>
          <span className="text-xs sm:text-[0.8125rem] font-bold text-forest-950">
            Pilih Satu atau Banyak Foto Kegiatan Sekaligus
          </span>
          <span className="text-[0.6875rem] text-ink-subtle">
            Foto pertama otomatis dijadikan sampul album, dan dapat diganti kapan saja.
          </span>
        </button>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {photos.map((photoUrl, idx) => {
            const isCover = effectiveCover === photoUrl;
            return (
              <div
                key={`${photoUrl}-${idx}`}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-forest-950 border border-line"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoUrl}
                  alt={`Foto dokumentasi ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

                {/* Tombol Jadikan Cover */}
                <button
                  type="button"
                  onClick={() => setCoverUrl(photoUrl)}
                  className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.625rem] font-bold transition-colors cursor-pointer ${
                    isCover
                      ? "bg-gold-500 text-forest-950"
                      : "bg-black/55 text-white hover:bg-gold-500 hover:text-forest-950"
                  }`}
                >
                  {isCover ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Sampul Utama</span>
                    </>
                  ) : (
                    <>
                      <Star className="w-3 h-3" />
                      <span>Jadikan Sampul</span>
                    </>
                  )}
                </button>

                {/* Hapus Foto Tertentu */}
                <button
                  type="button"
                  onClick={() => handleRemovePhoto(idx)}
                  aria-label={`Hapus foto ke-${idx + 1}`}
                  className="absolute right-2 bottom-2 w-7 h-7 rounded-full bg-red-600/90 hover:bg-red-700 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Input tambahan via URL opsional */}
      <div className="flex gap-2">
        <input
          type="url"
          value={manualInput}
          onChange={(e) => setManualInput(e.target.value)}
          placeholder="Atau tempel URL gambar dokumentasi secara manual..."
          className="flex-1 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs text-forest-950 placeholder:text-ink-subtle/70 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
        />
        <button
          type="button"
          onClick={handleAddManualUrl}
          className="rounded-xl border border-line bg-canvas hover:bg-secondary px-3.5 py-2 text-xs font-bold text-forest-950 transition-colors cursor-pointer"
        >
          Tambah URL
        </button>
      </div>

      {errorMsg ? (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      ) : null}
    </div>
  );
}

