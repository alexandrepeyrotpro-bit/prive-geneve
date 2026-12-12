import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { VENUES } from "@/lib/venues";
import { ARTICLES } from "@/lib/blog";
import { lien } from "@/lib/i18n";
import { PAGES_OCCASIONS } from "@/lib/pages-occasions";

type Page = { chemin: string; changeFrequency: "weekly" | "monthly"; priority: number; lastModified?: string };

/** Chaque page existe en français (sans préfixe) et en anglais (/en), avec les liens hreflang entre les deux. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Page[] = [
    { chemin: "/", changeFrequency: "weekly", priority: 1 },
    { chemin: "/lieux", changeFrequency: "weekly", priority: 0.9 },
    ...PAGES_OCCASIONS.map((o) => ({ chemin: `/occasions/${o.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { chemin: "/restaurants", changeFrequency: "monthly", priority: 0.7 },
    { chemin: "/agenda", changeFrequency: "weekly", priority: 0.7 },
    { chemin: "/blog", changeFrequency: "weekly", priority: 0.7 },
    ...ARTICLES.map((a) => ({
      chemin: `/blog/${a.slug}`,
      lastModified: a.miseAJour ?? a.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // Les fiches au contenu fictif restent hors index tant que le lieu n'a pas signé.
    ...VENUES.filter((v) => !v.fictif).map((v) => ({
      chemin: `/lieux/${v.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
  const url = (chemin: string) => `${SITE_URL}${chemin === "/" ? "/" : chemin}`;
  return pages.flatMap(({ chemin, ...reste }) => {
    const languages = { "fr-CH": url(chemin), en: url(lien("en", chemin)), "x-default": url(chemin) };
    return [
      { url: url(chemin), ...reste, alternates: { languages } },
      { url: url(lien("en", chemin)), ...reste, priority: Math.round(reste.priority * 0.9 * 10) / 10, alternates: { languages } },
    ];
  });
}
