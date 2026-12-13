import "server-only";
import { cookies } from "next/headers";
import { lire, supabase } from "@/lib/supabase";

/**
 * Connexion à la page admin de l'espace restaurants (13 déc. 2026). Le lien admin seul ne suffit pas :
 * il faut aussi un lien de connexion à usage unique, envoyé à contact@tchintchin.ch, qui ouvre une
 * session de 30 jours dans ce navigateur (cookie httpOnly). Table sessions_admin.
 */
export const COOKIE_ADMIN = "tchin_admin";
const DUREE_CODE = 15 * 60 * 1000;
export const DUREE_SESSION = 30 * 24 * 3600 * 1000;
const JETON = /^[a-f0-9]{64}$/;

async function creer(type: "code" | "session", duree: number): Promise<string | null> {
  const lignes = await lire<{ jeton: string }[]>("sessions_admin", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ type, expire_at: new Date(Date.now() + duree).toISOString() }),
  });
  return lignes?.[0]?.jeton ?? null;
}

async function valide(type: "code" | "session", jeton: string | undefined): Promise<boolean> {
  if (!jeton || !JETON.test(jeton)) return false;
  const lignes = await lire<{ jeton: string }[]>(
    `sessions_admin?jeton=eq.${jeton}&type=eq.${type}&expire_at=gt.${encodeURIComponent(new Date().toISOString())}&select=jeton`,
  );
  return (lignes?.length ?? 0) > 0;
}

export function creerCode() {
  return creer("code", DUREE_CODE);
}

/** Échange un code de connexion (usage unique) contre une session. */
export async function consommerCode(code: string): Promise<string | null> {
  if (!(await valide("code", code))) return null;
  await supabase(`sessions_admin?jeton=eq.${code}`, { method: "DELETE" });
  return creer("session", DUREE_SESSION);
}

export async function estAdminConnecte(): Promise<boolean> {
  return valide("session", (await cookies()).get(COOKIE_ADMIN)?.value);
}

export async function deconnecter() {
  const jar = await cookies();
  const jeton = jar.get(COOKIE_ADMIN)?.value;
  if (jeton && JETON.test(jeton)) await supabase(`sessions_admin?jeton=eq.${jeton}`, { method: "DELETE" });
  jar.delete(COOKIE_ADMIN);
}
