import "server-only";

/**
 * Appel REST à Supabase avec la clé service_role (côté serveur uniquement).
 * Renvoie null si Supabase n'est pas configuré (développement local sans clés).
 */
export async function supabase(chemin: string, init: RequestInit = {}): Promise<Response | null> {
  const url = process.env.SUPABASE_URL;
  const cle = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !cle) return null;
  return fetch(`${url.replace(/\/$/, "")}/rest/v1/${chemin}`, {
    ...init,
    headers: {
      apikey: cle,
      // Les anciennes clés service_role sont des JWT ; les nouvelles clés secrètes (sb_secret_…) passent seulement dans apikey.
      ...(cle.startsWith("eyJ") ? { Authorization: `Bearer ${cle}` } : {}),
      "Content-Type": "application/json",
      ...init.headers,
    },
    cache: "no-store",
  });
}

/** Lecture JSON ; lève une erreur lisible si Supabase refuse. */
export async function lire<T>(chemin: string, init: RequestInit = {}): Promise<T | null> {
  const res = await supabase(chemin, init);
  if (!res) return null;
  if (!res.ok) throw new Error(`Supabase (${res.status}) sur ${chemin.split("?")[0]} : ${await res.text()}`);
  return (await res.json()) as T;
}
