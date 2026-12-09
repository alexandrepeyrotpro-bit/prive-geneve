import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { VENUES } from "@/lib/venues";
import { ARTICLES } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/lieux`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/restaurants`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/agenda`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...ARTICLES.map((a) => ({
      url: `${SITE_URL}/blog/${a.slug}`,
      lastModified: a.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
  // Les fiches au contenu fictif restent hors index tant que le lieu n'a pas signé.
  const lieux = VENUES.filter((v) => !v.fictif).map((v) => ({
    url: `${SITE_URL}/lieux/${v.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...pages, ...lieux];
}
