import { NextResponse, type NextRequest } from "next/server";
import { consommerCode, COOKIE_ADMIN, DUREE_SESSION } from "@/lib/admin";
import { lieuDuJeton, ADMIN } from "@/lib/espace";

/** Lien de connexion reçu par e-mail : /api/admin/connexion?code=…&espace=<jeton admin>. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code") ?? "";
  const espace = request.nextUrl.searchParams.get("espace") ?? "";
  const retour = new URL(`/espace/${(await lieuDuJeton(espace)) === ADMIN ? espace : ""}`, request.url);
  const session = await consommerCode(code);
  if (!session) {
    retour.searchParams.set("connexion", "expiree");
    return NextResponse.redirect(retour, 303);
  }
  const res = NextResponse.redirect(retour, 303);
  res.cookies.set(COOKIE_ADMIN, session, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: DUREE_SESSION / 1000,
  });
  return res;
}
