import { NextResponse, type NextRequest } from "next/server";

/**
 * Langues du site : le français est servi sans préfixe (réécrit en interne vers /fr/…),
 * l'anglais sous /en/…. Une adresse en /fr/… est redirigée vers sa version sans préfixe.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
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
