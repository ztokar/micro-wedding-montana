import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { sitePages } from "@/lib/pages";
import { toolPages } from "@/lib/tools/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://microweddingmontana.com";
  return [
    { url: `${base}/`, lastModified: new Date(), priority: 1 },
    { url: `${base}/guides`, lastModified: new Date(), priority: 0.8 },
    ...sitePages.map((p) => ({ url: `${base}/${p.slug}`, lastModified: new Date(), priority: 0.8 })),
    { url: `${base}/tools`, lastModified: new Date(), priority: 0.8 },
    ...toolPages.map((p) => ({ url: `${base}/tools/${p.slug}`, lastModified: new Date(), priority: 0.8 })),
    ...guides.map((guide) => ({
      url: `${base}/guides/${guide.slug}`,
      lastModified: new Date(),
      priority: 0.7
    }))
  ];
}
