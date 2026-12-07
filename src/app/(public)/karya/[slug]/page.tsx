import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getAllKarya, getKaryaBySlug } from "@/lib/data/public";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import { buildOgImageUrl, getSiteUrl, SITE_NAME } from "@/lib/seo";
import {
  createExcerpt,
  estimateReadingMinutes,
  formatTanggalIndo,
} from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { ShareButtons } from "@/components/shared/share-buttons";
import { KaryaCard } from "@/components/cards/karya-card";

interface KaryaDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const all = await getAllKarya();
  return all.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: KaryaDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const karya = await getKaryaBySlug(slug);

  if (!karya) {
    return {
      title: "Karya Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const description = createExcerpt(karya.isi_konten, 155);
  const ogImage = buildOgImageUrl(karya.thumbnail_url);
  const canonicalPath = `/karya/${karya.slug}`;

  return {
    title: karya.judul,
    description,
    authors: [{ name: karya.penulis }],
    keywords: [karya.kategori, karya.penulis, "Karya Kader", SITE_NAME],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: karya.judul,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "article",
      section: karya.kategori,
      authors: [karya.penulis],
      publishedTime: karya.created_at,
      modifiedTime: karya.updated_at || karya.created_at,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: karya.judul,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: karya.judul,
      description,
      images: [ogImage],
    },
  };
}

async function KaryaArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [karya, allKarya] = await Promise.all([
    getKaryaBySlug(slug),
    getAllKarya(),
  ]);

  if (!karya) {
    notFound();
  }

  const related = allKarya.filter((item) => item.slug !== karya.slug).slice(0, 3);
  const readMins = estimateReadingMinutes(karya.isi_konten);
  const initials = karya.penulis
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const siteUrl = getSiteUrl();
  const ogImage = buildOgImageUrl(karya.thumbnail_url);
  const resolvedImage = ogImage.startsWith("http")
    ? ogImage
    : `${siteUrl}${ogImage}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: karya.judul,
    description: createExcerpt(karya.isi_konten, 155),
    image: [resolvedImage],
    datePublished: karya.created_at,
    dateModified: karya.updated_at || karya.created_at,
    articleSection: karya.kategori,
    author: {
      "@type": "Person",
      name: karya.penulis,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    mainEntityOfPage: `${siteUrl}/karya/${karya.slug}`,
  };

  return (
    <div className="space-y-14 md:space-y-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/karya"
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-forest-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Karya</span>
        </Link>

        <article className="bg-surface rounded-[24px] sm:rounded-[28px] p-6 sm:p-10 md:p-12 border border-line shadow-[var(--shadow-card)] space-y-7">
          {/* Meta Kategori & Tanggal */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-ink-subtle">
            <Badge variant="goldSoft" className="text-xs px-3.5 py-1">
              {karya.kategori}
            </Badge>
            <span>{formatTanggalIndo(karya.created_at, "long")}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {readMins} menit baca
            </span>
          </div>

          {/* Judul Utama */}
          <h1 className="text-2xl sm:text-3xl md:text-[2.375rem] font-extrabold text-forest-950 leading-[1.18] tracking-[-0.02em]">
            {karya.judul}
          </h1>

          {/* Penulis & Tombol Bagikan */}
          <div className="pt-2 pb-6 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-emerald-800 text-gold-400 text-sm font-extrabold flex items-center justify-center shrink-0">
                {initials}
              </span>
              <div>
                <span className="block text-sm font-extrabold text-forest-950">
                  {karya.penulis}
                </span>
                <span className="block text-xs text-ink-subtle">
                  Ruang Literasi PAC IPNU IPPNU Bangsri
                </span>
              </div>
            </div>

            <ShareButtons title={karya.judul} />
          </div>

          {/* Gambar Thumbnail */}
          {karya.thumbnail_url ? (
            <div className="relative w-full aspect-[16/9] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-forest-950 border border-line">
              <Image
                src={optimizeCloudinaryUrl(karya.thumbnail_url, { width: 1200 })}
                alt={karya.judul}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          ) : null}

          {/* Isi Konten Lengkap (Rich Text Editor) */}
          <div
            className="prose-heritage"
            dangerouslySetInnerHTML={{ __html: karya.isi_konten }}
          />
        </article>
      </div>

      {/* Karya Kader Lainnya */}
      {related.length > 0 ? (
        <section className="max-w-[75rem] mx-auto space-y-6 pt-4 border-t border-line">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
              Karya Kader Lainnya
            </h2>
            <Link
              href="/karya"
              className="text-xs sm:text-sm font-bold text-emerald-800 hover:text-forest-950"
            >
              Lihat Semua →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {related.map((item) => (
              <KaryaCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function KaryaDetailSkeleton() {
  return (
    <div className="max-w-3xl mx-auto bg-surface rounded-[28px] p-8 sm:p-12 border border-line space-y-6 animate-pulse">
      <div className="h-6 w-32 bg-canvas rounded-full" />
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

export default function KaryaDetailPage({ params }: KaryaDetailProps) {
  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 sm:px-6">
      <Suspense fallback={<KaryaDetailSkeleton />}>
        <KaryaArticleContent params={params} />
      </Suspense>
    </div>
  );
}

