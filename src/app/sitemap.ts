import type { MetadataRoute } from "next";
import { getAllKabar, getAllKarya, getKegiatanList } from "@/lib/data/public";
import { getKegiatanSlugOrId } from "@/lib/kegiatan-routing";
import { getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [karyaList, kabarList, kegiatanList] = await Promise.all([
    getAllKarya(),
    getAllKabar(),
    getKegiatanList(),
  ]);

  const kegiatanRoutes: MetadataRoute.Sitemap = kegiatanList.map((item) => ({
    url: `${siteUrl}/kegiatan/${getKegiatanSlugOrId(item)}`,
    lastModified: item.created_at,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/tentang-kami`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/karya`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/kabar`,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const karyaRoutes: MetadataRoute.Sitemap = karyaList.map((item) => ({
    url: `${siteUrl}/karya/${item.slug}`,
    lastModified: item.updated_at || item.created_at,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const kabarRoutes: MetadataRoute.Sitemap = kabarList.map((item) => ({
    url: `${siteUrl}/kabar/${item.slug}`,
    lastModified: item.updated_at || item.created_at,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...kegiatanRoutes, ...karyaRoutes, ...kabarRoutes];
}

