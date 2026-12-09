/**
 * Version anglaise du site (Alexandre, 9 déc. 2026).
 * Le français reste la langue par défaut, sans préfixe ; l'anglais vit sous /en/…
 * Les deux versions partagent les mêmes slugs (/lieux/alma ↔ /en/lieux/alma).
 * Utilisable côté client comme côté serveur (sans next/root-params).
 */
export const LANGUES = ["fr", "en"] as const;
export type Langue = (typeof LANGUES)[number];

export function estLangue(x: unknown): x is Langue {
  return x === "fr" || x === "en";
}

/** Chemin d'une page dans la langue voulue : lien("en", "/lieux") → "/en/lieux". */
export function lien(langue: Langue, chemin: string): string {
  if (langue === "fr") return chemin;
  if (chemin === "/") return "/en";
  if (chemin.startsWith("/#") || chemin.startsWith("/?")) return `/en${chemin.slice(1)}`;
  return `/en${chemin}`;
}

/** Chemin de la même page dans l'autre langue, à partir de l'URL du navigateur. */
export function cheminAutreLangue(chemin: string): string {
  // Défensif : la réécriture interne peut faire apparaître /fr devant le chemin.
  const sansFr = chemin === "/fr" ? "/" : chemin.startsWith("/fr/") ? chemin.slice(3) : chemin;
  if (sansFr === "/en") return "/";
  if (sansFr.startsWith("/en/")) return sansFr.slice(3);
  return lien("en", sansFr);
}

/** Balises hreflang et canonique d'une page, à partir de son chemin français. */
export function alternates(langue: Langue, chemin: string) {
  return {
    canonical: lien(langue, chemin),
    languages: { "fr-CH": chemin, en: lien("en", chemin), "x-default": chemin },
  };
}

/** Choisit le texte de la langue : tr(langue, "Bonjour", "Hello"). */
export function tr<T>(langue: Langue, fr: T, en: T): T {
  return langue === "en" ? en : fr;
}

/** Locale Intl de la langue. */
export function locale(langue: Langue) {
  return langue === "en" ? "en-GB" : "fr-CH";
}
