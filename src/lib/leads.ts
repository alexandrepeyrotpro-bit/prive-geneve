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
 * Prévient l'équipe par e-mail à chaque nouvelle demande ou candidature, à contact@tchintchin.ch
 * (ou NOTIF_DESTINATAIRE).
 * - Si RESEND_API_KEY est définie : envoi via Resend (expéditeur NOTIF_EXPEDITEUR).
 * - Sinon : envoi via FormSubmit (formsubmit.co, sans clé). La toute première fois, FormSubmit
 *   envoie un lien d'activation à l'adresse destinataire ; les e-mails partent dès qu'il est cliqué.
 * Un échec d'envoi n'empêche jamais l'enregistrement de la demande.
 */
async function notifier(table: Table, e: Record<string, unknown>) {
  const destinataire = process.env.NOTIF_DESTINATAIRE || EMAIL_CONTACT;
  const nom = [e.prenom, e.nom].filter(Boolean).join(" ") || String(e.contact ?? "");
  const sujet =
    table === "demandes"
      ? `Nouvelle demande : ${e.occasion ?? "événement"}${e.lieu ? ` · ${e.lieu}` : ""} (${nom || "sans nom"})`
      : `Nouveau restaurant candidat : ${e.etablissement ?? (nom || "sans nom")}`;
  const champs = Object.fromEntries(
    Object.entries(e)
      .filter(([, v]) => v !== null && v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0))
      .map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : String(v)]),
  );
  const email = typeof e.email === "string" && e.email ? e.email : undefined;
  const cle = process.env.RESEND_API_KEY;
  try {
    const res = cle
      ? await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: process.env.NOTIF_EXPEDITEUR || "Tchintchin <onboarding@resend.dev>",
            to: [destinataire],
            reply_to: email,
            subject: sujet,
            text: Object.entries(champs).map(([k, v]) => `${k} : ${v}`).join("\n"),
          }),
          signal: AbortSignal.timeout(8000),
          cache: "no-store",
        })
      : await fetch(`https://formsubmit.co/ajax/${destinataire}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: "https://www.tchintchin.ch",
            Referer: "https://www.tchintchin.ch/demande",
          },
          body: JSON.stringify({
            ...champs,
            _subject: sujet,
            _template: "table",
            _captcha: "false",
            ...(email ? { _replyto: email } : {}),
          }),
          signal: AbortSignal.timeout(8000),
          cache: "no-store",
        });
    const texte = await res.text();
    if (!res.ok || texte.includes('"success":"false"')) console.error(`[leads] e-mail non envoyé (${res.status}) : ${texte}`);
  } catch (err) {
    console.error("[leads] e-mail non envoyé", err);
  }
}
