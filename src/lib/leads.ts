import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Enregistrement des demandes (leads) et des candidatures restaurants.
 *
 * - Si SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont définies, la ligne est
 *   insérée dans Supabase (tables décrites dans supabase/schema.sql).
 * - Sinon, en local, elle est ajoutée à .data/<table>.jsonl ;
 *   en production sans Supabase, elle est seulement écrite dans les logs du serveur.
 *
 */
export type Table = "demandes" | "partenaires";

export async function enregistrer(table: Table, ligne: Record<string, unknown>) {
  const enregistrement = { ...ligne, created_at: new Date().toISOString() };
  const url = process.env.SUPABASE_URL;
  const cle = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (url && cle) {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: cle,
        // Les anciennes clés service_role sont des JWT ; les nouvelles clés secrètes (sb_secret_…) passent seulement dans apikey.
        ...(cle.startsWith("eyJ") ? { Authorization: `Bearer ${cle}` } : {}),
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(enregistrement),
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`Supabase a refusé l'insertion (${res.status}) : ${await res.text()}`);
    }
    return;
  }

  if (process.env.NODE_ENV !== "production") {
    const dossier = path.join(process.cwd(), ".data");
    await mkdir(dossier, { recursive: true });
    await appendFile(path.join(dossier, `${table}.jsonl`), JSON.stringify(enregistrement) + "\n");
    return;
  }

  console.warn(`[leads] Supabase non configuré : ${table} écrit uniquement dans les logs.`);
  console.log(`[leads:${table}]`, JSON.stringify(enregistrement));
}
