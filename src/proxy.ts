import { NextResponse, type NextRequest } from "next/server";
import { VENUES } from "@/lib/venues";

/**
 * Pages retirées du site : redirection permanente vers la liste, pour que Google
 * les sorte proprement de l'index (sinon il voit une page 200 en noindex, une « 404 douce »).
 * Toute fiche lieu inconnue est aussi redirigée vers /lieux.
 */
const RETIREES: Record<string, string> = {
  "/blog/odeon-menu-de-noel": "/blog",
  "/blog/patio-soiree-de-noel": "/blog",
};
const SLUGS_LIEUX = new Set(VENUES.map((v) => v.slug));

function redirectionRetiree(chemin: string): string | undefined {
  const en = chemin === "/en" || chemin.startsWith("/en/");
  const sansEn = en ? chemin.slice(3) || "/" : chemin;
  const prefixe = en ? "/en" : "";
  if (RETIREES[sansEn]) return prefixe + RETIREES[sansEn];
  const m = sansEn.match(/^\/lieux\/([^/]+)\/?$/);
  if (m && !SLUGS_LIEUX.has(m[1])) return `${prefixe}/lieux`;
  return undefined;
}

/**
 * Langues du site : le français est servi sans préfixe (réécrit en interne vers /fr/…),
 * l'anglais sous /en/…. Une adresse en /fr/… est redirigée vers sa version sans préfixe.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cible = redirectionRetiree(pathname);
  if (cible) {
    const url = request.nextUrl.clone();
    url.pathname = cible;
    url.search = "";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  const url = request.nextUrl.clone();
  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  url.pathname = pathname === "/" ? "/fr" : `/fr${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Ni les fichiers (images, vidéos, sitemap.xml…), ni les ressources internes de Next et Vercel.
  matcher: ["/((?!_next|_vercel|api|.*\\..*).*)"],
};
