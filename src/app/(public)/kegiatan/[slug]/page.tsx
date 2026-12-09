import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { optimizeCloudinaryUrl } from "@/lib/cloudinary";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Images, MapPin } from "lucide-react";
import { KegiatanGallery } from "@/components/kegiatan/kegiatan-gallery";
import { ShareButtons } from "@/components/shared/share-buttons";
import { Badge } from "@/components/ui/badge";
import {
  getDokumentasiList,
  getKegiatanDetailByParam,
  getKegiatanList,
} from "@/lib/data/public";
import { formatTanggalIndo } from "@/lib/format";
import { getKegiatanHref, getKegiatanSlugOrId } from "@/lib/kegiatan-routing";
import { buildOgImageUrl, getSiteUrl, SITE_NAME } from "@/lib/seo";

interface KegiatanDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const [kegiatanList, albums] = await Promise.all([
    getKegiatanList(),
    getDokumentasiList(),
  ]);

  const params = new Set<string>();
  for (const k of kegiatanList) params.add(getKegiatanSlugOrId(k));
  for (const a of albums) {
    if (a.kegiatan_target) params.add(a.kegiatan_target);
  }
  return Array.from(params).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: KegiatanDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getKegiatanDetailByParam(slug);

  if (!detail) {
    return {
      title: "Kegiatan Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const { kegiatan, coverUrl } = detail;
  const description =
    kegiatan.deskripsi ||
    `Detail kegiatan ${kegiatan.judul} PAC IPNU IPPNU Kecamatan Bangsri.`;
  const ogImage = buildOgImageUrl(coverUrl);
  const canonicalPath = `/kegiatan/${detail.canonicalSlug}`;

  return {
    title: kegiatan.judul,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: kegiatan.judul,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "article",
      images: [{ url: ogImage, width: 1200, height: 630, alt: kegiatan.judul }],
    },
    twitter: {
      card: "summary_large_image",
      title: kegiatan.judul,
      description,
      images: [ogImage],
    },
  };
}

async function KegiatanDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [detail, kegiatanList] = await Promise.all([
    getKegiatanDetailByParam(slug),
    getKegiatanList(),
  ]);

  if (!detail) {
    notFound();
  }

  const { kegiatan, albums, allPhotos } = detail;
  const otherEvents = kegiatanList
    .filter((k) => k.id !== kegiatan.id)
    .slice(0, 3);
  const others = await Promise.all(otherEvents.map(async (item) => {
    const related = await getKegiatanDetailByParam(getKegiatanSlugOrId(item));
    return { item, coverUrl: related?.coverUrl };
  }));

  const siteUrl = getSiteUrl();
  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: kegiatan.judul,
    description: kegiatan.deskripsi,
    startDate: kegiatan.tanggal,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: kegiatan.lokasi,
    },
    organizer: { "@type": "Organization", name: SITE_NAME },
    url: `${siteUrl}/kegiatan/${detail.canonicalSlug}`,
  };

  return (
    <div className="space-y-14 md:space-y-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      <div className="max-w-6xl mx-auto space-y-6">
        <Link
          href="/#kalender-section"
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-forest-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Kalender Kegiatan</span>
        </Link>

        <article className="bg-surface rounded-[1.5rem] sm:rounded-[1.75rem] p-6 sm:p-10 border border-line shadow-[var(--shadow-card)] grid items-start gap-8 lg:grid-cols-2">
          {/* Dokumentasi terelasi */}
          <section className="min-w-0 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-forest-950 inline-flex items-center gap-2">
                <Images className="w-5 h-5 text-emerald-800" />
                Dokumentasi Kegiatan
              </h2>
              <span className="text-xs font-semibold text-ink-subtle">
                {allPhotos.length} foto
                {albums.length > 1 ? ` • ${albums.length} album` : ""}
              </span>
            </div>
            <KegiatanGallery photos={allPhotos} title={kegiatan.judul} />
          </section>
          <div className="min-w-0 space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-ink-subtle">
              <Badge variant="emerald">Detail Kegiatan</Badge>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5 text-emerald-600" />
                {formatTanggalIndo(kegiatan.tanggal, "long")}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {kegiatan.waktu}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-[2.375rem] font-extrabold text-forest-950 leading-[1.18] tracking-[-0.02em]">
              {kegiatan.judul}
            </h1>

            <div className="pb-6 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{kegiatan.lokasi}</span>
              </p>
              <ShareButtons title={kegiatan.judul} />
            </div>

            {kegiatan.deskripsi ? (
              <p className="text-sm sm:text-base text-ink-muted leading-[1.75]">
                {kegiatan.deskripsi}
              </p>
            ) : null}

          </div>
        </article>
      </div>

      {others.length > 0 ? (
        <section className="max-w-[75rem] mx-auto space-y-6 pt-4 border-t border-line">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-forest-950">
              Kegiatan Lainnya
            </h2>
            <Link
              href="/#kalender-section"
              className="text-xs sm:text-sm font-bold text-emerald-800 hover:text-forest-950"
            >
              Lihat Kalender →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {others.map(({ item, coverUrl }) => (
              <Link
                key={item.id}
                href={getKegiatanHref(item)}
                className="group bg-surface rounded-[1.25rem] p-6 border border-line shadow-[var(--shadow-card)] hover:-translate-y-1 transition-all duration-200 flex flex-col gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-canvas">
                  <Image
                    src={optimizeCloudinaryUrl(coverUrl, { width: 800 })}
                    alt=""
                    fill
                    sizes="(min-width: 1200px) 350px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <Badge variant="goldSoft" className="self-start">
                  {formatTanggalIndo(item.tanggal, "long")}
                </Badge>
                <h3 className="text-base font-extrabold text-forest-950 group-hover:text-emerald-600 transition-colors leading-[1.3]">
                  {item.judul}
                </h3>
                <p className="text-xs font-bold text-emerald-800 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.lokasi}</span>
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function KegiatanDetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto bg-surface rounded-[1.75rem] p-8 sm:p-12 border border-line space-y-6 animate-pulse">
      <div className="h-6 w-40 bg-canvas rounded-full" />
      <div className="h-10 w-4/5 bg-canvas rounded-xl" />
      <div className="h-64 w-full bg-canvas rounded-2xl" />
      <div className="space-y-3">
        <div className="h-4 w-full bg-canvas rounded" />
        <div className="h-4 w-3/4 bg-canvas rounded" />
      </div>
    </div>
  );
}

export default function KegiatanDetailPage({ params }: KegiatanDetailProps) {
  return (
    <div className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 sm:px-6">
      <Suspense fallback={<KegiatanDetailSkeleton />}>
        <KegiatanDetailContent params={params} />
      </Suspense>
    </div>
  );
}

