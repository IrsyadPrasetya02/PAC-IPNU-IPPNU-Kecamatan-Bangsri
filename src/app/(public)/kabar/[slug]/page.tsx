import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { getAllKabar, getKabarBySlug } from "@/lib/data/public";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import {
  createExcerpt,
  estimateReadingMinutes,
  formatTanggalIndo,
} from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { ShareButtons } from "@/components/shared/share-buttons";
import { KabarCard } from "@/components/cards/kabar-card";

interface KabarDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const all = await getAllKabar();
  return all.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: KabarDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const kabar = await getKabarBySlug(slug);

  if (!kabar) {
    return { title: "Berita Tidak Ditemukan" };
  }

  const description = createExcerpt(kabar.isi_berita, 155);
  const ogImage = optimizeCloudinaryUrl(kabar.thumbnail_url, { width: 1200 });

  return {
    title: kabar.judul,
    description,
    openGraph: {
      title: kabar.judul,
      description,
      type: "article",
      publishedTime: kabar.created_at,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
  };
}

async function KabarArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [kabar, allKabar] = await Promise.all([
    getKabarBySlug(slug),
    getAllKabar(),
  ]);

  if (!kabar) {
    notFound();
  }

  const recommendations = allKabar
    .filter((item) => item.slug !== kabar.slug)
    .slice(0, 3);
  const readMins = estimateReadingMinutes(kabar.isi_berita);

  return (
    <div className="space-y-14 md:space-y-20">
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/kabar"
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-forest-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Kabar Terbaru</span>
        </Link>

        <article className="bg-surface rounded-[24px] sm:rounded-[28px] p-6 sm:p-10 md:p-12 border border-line shadow-[var(--shadow-card)] space-y-7">
          {/* Meta Tanggal & Waktu Baca */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-ink-subtle">
            <Badge variant="emerald">Warta Organisasi</Badge>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              {formatTanggalIndo(kabar.created_at, "long")}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {readMins} menit baca
            </span>
          </div>

          {/* Judul Berita */}
          <h1 className="text-2xl sm:text-3xl md:text-[2.375rem] font-extrabold text-forest-950 leading-[1.18] tracking-[-0.02em]">
            {kabar.judul}
          </h1>

          {/* Redaksi & Bagikan */}
          <div className="pt-2 pb-6 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block text-sm font-extrabold text-forest-950">
                Tim Media PAC IPNU IPPNU Bangsri
              </span>
              <span className="block text-xs text-ink-subtle">
                Liputan Kegiatan & Informasi Pelajar
              </span>
            </div>

            <ShareButtons title={kabar.judul} />
          </div>

          {/* Foto Utama */}
          {kabar.thumbnail_url ? (
            <div className="relative w-full aspect-[16/9] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-forest-950 border border-line">
              <Image
                src={optimizeCloudinaryUrl(kabar.thumbnail_url, { width: 1200 })}
                alt={kabar.judul}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          ) : null}

          {/* Isi Berita Lengkap */}
          <div
            className="prose-heritage"
            dangerouslySetInnerHTML={{ __html: kabar.isi_berita }}
          />
        </article>
      </div>

      {/* Rekomendasi Berita Terbaru Lainnya (PRD Bagian 4.4) */}
      {recommendations.length > 0 ? (
        <section className="max-w-[75rem] mx-auto space-y-6 pt-4 border-t border-line">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
              Rekomendasi Berita Terbaru Lainnya
            </h2>
            <Link
              href="/kabar"
              className="text-xs sm:text-sm font-bold text-emerald-800 hover:text-forest-950"
            >
              Semua Berita →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {recommendations.map((item) => (
              <KabarCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function KabarDetailSkeleton() {
  return (
    <div className="max-w-3xl mx-auto bg-surface rounded-[28px] p-8 sm:p-12 border border-line space-y-6 animate-pulse">
      <div className="h-6 w-36 bg-canvas rounded-full" />
      <div className="h-10 w-4/5 bg-canvas rounded-xl" />
      <div className="h-64 w-full bg-canvas rounded-2xl" />
      <div className="space-y-3">
        <div className="h-4 w-full bg-canvas rounded" />
        <div className="h-4 w-11/12 bg-canvas rounded" />
        <div className="h-4 w-3/4 bg-canvas rounded" />
      </div>
    </div>
  );
}

export default function KabarDetailPage({ params }: KabarDetailProps) {
  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 sm:px-6">
      <Suspense fallback={<KabarDetailSkeleton />}>
        <KabarArticleContent params={params} />
      </Suspense>
    </div>
  );
}

