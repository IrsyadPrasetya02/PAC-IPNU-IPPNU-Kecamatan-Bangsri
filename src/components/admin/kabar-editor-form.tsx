"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Save,
} from "lucide-react";
import {
  saveKabarAction,
  type CrudActionState,
} from "@/app/admin/crud-actions";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Button } from "@/components/ui/button";
import { slugifyText } from "@/lib/content";
import type { Kabar } from "@/types/database";

interface KabarEditorFormProps {
  initialData?: Kabar | null;
  defaultDateIso?: string;
}

const INITIAL_STATE: CrudActionState = {};

export function KabarEditorForm({
  initialData,
  defaultDateIso = "",
}: KabarEditorFormProps) {
  const router = useRouter();
  const isEdit = Boolean(initialData?.id);

  const [judul, setJudul] = useState(initialData?.judul ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initialData?.slug));
  const [isPublished, setIsPublished] = useState<boolean>(
    initialData ? initialData.is_published : true
  );

  const [state, formAction, isPending] = useActionState(
    saveKabarAction,
    INITIAL_STATE
  );

  useEffect(() => {
    if (state?.success && state.timestamp && !isEdit) {
      router.push("/admin/kabar");
    }
  }, [state, isEdit, router]);

  function handleJudulChange(nextJudul: string) {
    setJudul(nextJudul);
    if (!slugTouched) {
      setSlug(slugifyText(nextJudul));
    }
  }

  const initialDateValue = initialData?.created_at
    ? initialData.created_at.slice(0, 10)
    : defaultDateIso;

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="id" value={initialData?.id ?? ""} />
      <input
        type="hidden"
        name="is_published"
        value={isPublished ? "true" : "false"}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/kabar"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800 hover:text-forest-950"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Kabar</span>
        </Link>

        <div className="inline-flex items-center rounded-full border border-line bg-surface p-1 text-xs font-bold shadow-xs">
          <button
            type="button"
            onClick={() => setIsPublished(true)}
            className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
              isPublished
                ? "bg-emerald-800 text-white"
                : "text-ink-muted hover:text-forest-950"
            }`}
          >
            Published (Tayang)
          </button>
          <button
            type="button"
            onClick={() => setIsPublished(false)}
            className={`rounded-full px-3.5 py-1.5 transition-colors cursor-pointer ${
              !isPublished
                ? "bg-gold-500 text-forest-950"
                : "text-ink-muted hover:text-forest-950"
            }`}
          >
            Simpan Draft
          </button>
        </div>
      </div>

      {state?.error ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-xs sm:text-sm font-semibold text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span>{state.error}</span>
        </div>
      ) : null}

      {state?.success && state.message ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl border border-emerald-800/25 bg-secondary px-4 py-3.5 text-xs sm:text-sm font-semibold text-forest-950"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-800" />
          <span>{state.message}</span>
        </div>
      ) : null}

      <div className="rounded-[1.5rem] bg-surface border border-line p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5 md:col-span-3">
            <label
              htmlFor="kabar-judul"
              className="block text-xs sm:text-[0.8125rem] font-bold text-forest-950"
            >
              Judul Berita
            </label>
            <input
              id="kabar-judul"
              name="judul"
              type="text"
              required
              value={judul}
              onChange={(e) => handleJudulChange(e.target.value)}
              placeholder="Masukkan judul liputan kegiatan atau kabar organisasi..."
              className="w-full rounded-xl border border-line bg-canvas/50 px-4 py-3 text-sm sm:text-base font-semibold text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="kabar-slug"
                className="block text-xs font-bold text-forest-950"
              >
                Slug URL Otomatis
              </label>
              <button
                type="button"
                onClick={() => {
                  setSlug(slugifyText(judul));
                  setSlugTouched(false);
                }}
                className="inline-flex items-center gap-1 text-[0.6875rem] font-semibold text-emerald-800 hover:text-forest-950 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Sinkronkan dari Judul</span>
              </button>
            </div>
            <div className="flex items-center rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-xs sm:text-sm focus-within:bg-surface focus-within:border-emerald-800">
              <span className="text-ink-subtle font-mono select-none">
                /kabar/
              </span>
              <input
                id="kabar-slug"
                name="slug"
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugifyText(e.target.value));
                }}
                placeholder="slug-otomatis-berita"
                className="flex-1 bg-transparent font-mono text-forest-950 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="kabar-tanggal"
              className="block text-xs font-bold text-forest-950"
            >
              Tanggal Publikasi
            </label>
            <input
              id="kabar-tanggal"
              name="tanggal_berita"
              type="date"
              defaultValue={initialDateValue}
              className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            />
          </div>
        </div>

        <ImageUploadField
          name="thumbnail_url"
          label="Foto Utama Berita (Thumbnail)"
          defaultValue={initialData?.thumbnail_url ?? ""}
          folder="pac-ipnu-ippnu-bangsri/kabar"
        />

        <RichTextEditor
          name="isi_berita"
          label="Isi Berita Lengkap"
          defaultValue={initialData?.isi_berita ?? ""}
          placeholder="Tuliskan laporan kegiatan atau rilis berita secara lengkap..."
          folder="pac-ipnu-ippnu-bangsri/kabar"
        />
      </div>

      <div className="flex items-center justify-end gap-3">
        <Link
          href="/admin/kabar"
          className="rounded-xl border border-line bg-surface px-5 py-3 text-xs sm:text-sm font-bold text-ink-muted hover:text-forest-950"
        >
          Batal
        </Link>
        <Button
          type="submit"
          variant="emerald"
          size="lg"
          disabled={isPending}
          className="rounded-xl"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
              <span>Menyimpan Berita...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4 text-gold-400" />
              <span>
                {isEdit
                  ? "Perbarui Berita"
                  : isPublished
                    ? "Publikasikan Berita"
                    : "Simpan sebagai Draft"}
              </span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

