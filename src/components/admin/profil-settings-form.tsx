"use client";

import { useActionState, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import {
  updateSiteSettingsAction,
  type CrudActionState,
} from "@/app/admin/crud-actions";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/types/database";

interface ProfilSettingsFormProps {
  settings: SiteSettings;
}

const INITIAL_STATE: CrudActionState = {};

export function ProfilSettingsForm({ settings }: ProfilSettingsFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateSiteSettingsAction,
    INITIAL_STATE
  );

  const [misiItems, setMisiItems] = useState<string[]>(
    settings.misi.length > 0 ? settings.misi : [""]
  );

  function updateMisiAt(index: number, value: string) {
    setMisiItems((prev) => prev.map((item, idx) => (idx === index ? value : item)));
  }

  function addMisiItem() {
    setMisiItems((prev) => [...prev, ""]);
  }

  function removeMisiItem(index: number) {
    setMisiItems((prev) =>
      prev.length <= 1 ? prev : prev.filter((_, idx) => idx !== index)
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <input
        type="hidden"
        name="misi_json"
        value={JSON.stringify(misiItems)}
      />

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

      {/* Kartu 1: Tentang Kami & Hero Banner */}
      <section className="rounded-[1.5rem] bg-surface border border-line p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-forest-950">
            Profil Organisasi & Latar Hero Banner
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Ditampilkan pada bagian Hero Banner, section Tentang Kami di Beranda,
            serta halaman Tentang Kami.
          </p>
        </div>

        <ImageUploadField
          name="hero_image_url"
          label="Foto Latar Hero Banner"
          defaultValue={settings.hero_image_url}
          folder="pac-ipnu-ippnu-bangsri/hero"
          helperText="Unggah foto kegiatan resolusi tinggi (lanskap) untuk latar Hero Banner."
        />

        <div className="space-y-1.5">
          <label
            htmlFor="tentang_kami"
            className="block text-xs sm:text-[0.8125rem] font-bold text-forest-950"
          >
            Paragraf Tentang Kami
          </label>
          <textarea
            id="tentang_kami"
            name="tentang_kami"
            rows={4}
            required
            defaultValue={settings.tentang_kami}
            className="w-full rounded-xl border border-line bg-canvas/50 px-4 py-3 text-sm text-forest-950 leading-relaxed focus:bg-surface focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
          />
        </div>
      </section>

      {/* Kartu 2: Visi & Misi */}
      <section className="rounded-[1.5rem] bg-surface border border-line p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-forest-950">
            Visi & Misi Organisasi
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Ditampilkan pada kartu bento Visi & Misi di halaman Beranda dan
            Tentang Kami.
          </p>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="visi"
            className="block text-xs sm:text-[0.8125rem] font-bold text-forest-950"
          >
            Teks Visi
          </label>
          <textarea
            id="visi"
            name="visi"
            rows={3}
            required
            defaultValue={settings.visi}
            className="w-full rounded-xl border border-line bg-canvas/50 px-4 py-3 text-sm text-forest-950 leading-relaxed focus:bg-surface focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
          />
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-[0.8125rem] font-bold text-forest-950">
              Daftar Butir Misi ({misiItems.length} poin)
            </span>
            <button
              type="button"
              onClick={addMisiItem}
              className="inline-flex items-center gap-1 rounded-full bg-secondary hover:bg-emerald-800 hover:text-white px-3 py-1.5 text-xs font-bold text-emerald-800 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Poin Misi</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {misiItems.map((misi, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="mt-2.5 inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gold-500 text-forest-950 text-xs font-extrabold shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={misi}
                  onChange={(e) => updateMisiAt(idx, e.target.value)}
                  placeholder={`Tuliskan butir misi ke-${idx + 1}...`}
                  className="flex-1 rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                />
                {misiItems.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeMisiItem(idx)}
                    aria-label={`Hapus misi ke-${idx + 1}`}
                    className="mt-1.5 w-9 h-9 rounded-xl border border-line bg-canvas hover:bg-red-50 hover:border-red-200 text-ink-subtle hover:text-red-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kartu 3: Kontak Pengurus & Media Sosial Footer */}
      <section className="rounded-[1.5rem] bg-surface border border-line p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-forest-950">
            Contact Person & Media Sosial (Footer)
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Informasi kontak resmi pengurus dan tautan media sosial yang tampil
            pada Footer seluruh halaman publik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="contact_whatsapp"
              className="block text-xs font-bold text-forest-950"
            >
              Nomor Narahubung WhatsApp (Teks Tampil)
            </label>
            <input
              id="contact_whatsapp"
              name="contact_whatsapp"
              type="text"
              defaultValue={settings.contact_whatsapp ?? ""}
              placeholder="+62 812-3456-7890 (IPNU) • +62 857-9876-5432 (IPPNU)"
              className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact_email"
              className="block text-xs font-bold text-forest-950"
            >
              Alamat Email Resmi
            </label>
            <input
              id="contact_email"
              name="contact_email"
              type="email"
              defaultValue={settings.contact_email ?? ""}
              placeholder="pacipnuippnubangsri@gmail.com"
              className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact_address"
            className="block text-xs font-bold text-forest-950"
          >
            Alamat Sekretariat
          </label>
          <input
            id="contact_address"
            name="contact_address"
            type="text"
            defaultValue={settings.contact_address ?? ""}
            placeholder="Kecamatan Bangsri, Jepara, Jawa Tengah"
            className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-line">
          <div className="space-y-1.5">
            <label
              htmlFor="social_whatsapp"
              className="block text-xs font-bold text-forest-950"
            >
              Tautan WhatsApp (wa.me)
            </label>
            <input
              id="social_whatsapp"
              name="social_whatsapp"
              type="url"
              defaultValue={settings.social_links?.whatsapp ?? ""}
              placeholder="https://wa.me/6281234567890"
              className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="social_instagram"
              className="block text-xs font-bold text-forest-950"
            >
              Tautan Instagram
            </label>
            <input
              id="social_instagram"
              name="social_instagram"
              type="url"
              defaultValue={settings.social_links?.instagram ?? ""}
              placeholder="https://instagram.com/pacipnuippnubangsri"
              className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="social_youtube"
              className="block text-xs font-bold text-forest-950"
            >
              Tautan YouTube
            </label>
            <input
              id="social_youtube"
              name="social_youtube"
              type="url"
              defaultValue={settings.social_links?.youtube ?? ""}
              placeholder="https://youtube.com/@..."
              className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="social_tiktok"
              className="block text-xs font-bold text-forest-950"
            >
              Tautan TikTok
            </label>
            <input
              id="social_tiktok"
              name="social_tiktok"
              type="url"
              defaultValue={settings.social_links?.tiktok ?? ""}
              placeholder="https://tiktok.com/@..."
              className="w-full rounded-xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-forest-950 focus:bg-surface focus:border-emerald-800 focus:outline-none"
            />
          </div>
        </div>
      </section>

      <div className="flex justify-end">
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
              <span>Menyimpan Perubahan...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4 text-gold-400" />
              <span>Simpan Pengaturan Situs</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

