import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { EMAIL_CONTACT } from "@/lib/marque";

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
  await stocker(table, enregistrement);
  await notifier(table, enregistrement);
}

async function stocker(table: Table, enregistrement: Record<string, unknown>) {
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

/**
 * Prévient l'équipe par e-mail à chaque nouvelle demande ou candidature.
 * Envoi via Resend (https://resend.com) si RESEND_API_KEY est définie ; sinon rien n'est envoyé.
 * Destinataire : NOTIF_DESTINATAIRE, ou contact@tchintchin.ch par défaut.
 * Expéditeur : NOTIF_EXPEDITEUR, ou l'adresse de test de Resend (qui n'écrit qu'au propriétaire du compte Resend).
 * Un échec d'envoi n'empêche jamais l'enregistrement de la demande.
 */
async function notifier(table: Table, e: Record<string, unknown>) {
  const cle = process.env.RESEND_API_KEY;
  if (!cle) return;
  const destinataire = process.env.NOTIF_DESTINATAIRE || EMAIL_CONTACT;
  const expediteur = process.env.NOTIF_EXPEDITEUR || "Tchintchin <onboarding@resend.dev>";
  const nom = [e.prenom, e.nom].filter(Boolean).join(" ");
  const sujet =
    table === "demandes"
      ? `Nouvelle demande : ${e.occasion ?? "événement"}${e.lieu ? ` · ${e.lieu}` : ""} (${nom || "sans nom"})`
      : `Nouveau restaurant candidat : ${e.etablissement ?? nom ?? "sans nom"}`;
  const lignes = Object.entries(e)
    .filter(([, v]) => v !== null && v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0))
    .map(([k, v]) => `${k} : ${Array.isArray(v) ? v.join(", ") : String(v)}`);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: expediteur,
        to: [destinataire],
        reply_to: typeof e.email === "string" && e.email ? e.email : undefined,
        subject: sujet,
        text: lignes.join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) console.error(`[leads] e-mail non envoyé (${res.status}) : ${await res.text()}`);
  } catch (err) {
    console.error("[leads] e-mail non envoyé", err);
  }
}
