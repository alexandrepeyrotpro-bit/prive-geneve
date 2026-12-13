import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { EMAIL_CONTACT } from "@/lib/marque";
import { supabase } from "@/lib/supabase";
import { getVenue } from "@/lib/venues";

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

export async function enregistrer(
  table: Table,
  ligne: Record<string, unknown>,
  options: { transmettreA?: string[] } = {},
) {
  const enregistrement = { ...ligne, created_at: new Date().toISOString() };
  const id = await stocker(table, enregistrement);
  const lieux = options.transmettreA ?? [];
  if (id !== null && lieux.length > 0) await enregistrerTransmissions(id, lieux);
  // Lieux qui correspondent aux critères, pour information : rien n'est envoyé aux restaurants (13 déc. 2026).
  const correspondants = lieux.map((s) => getVenue(s)?.nom ?? s).join(", ");
  await notifier(
    table,
    lieux.length > 0
      ? { ...enregistrement, "Lieux qui correspondent (rien ne leur a été envoyé)": correspondants }
      : enregistrement,
  );
}

/** Lieux à qui une demande sans lieu précis est transmise (voir src/lib/routage.ts). Un échec ne bloque pas la demande. */
async function enregistrerTransmissions(demandeId: number, lieux: string[]) {
  try {
    const res = await supabase("transmissions", {
      method: "POST",
      headers: { Prefer: "return=minimal,resolution=ignore-duplicates" },
      body: JSON.stringify(lieux.map((lieu) => ({ demande_id: demandeId, lieu }))),
    });
    if (res && !res.ok) console.error(`[leads] transmissions non enregistrées (${res.status}) : ${await res.text()}`);
  } catch (err) {
    console.error("[leads] transmissions non enregistrées", err);
  }
}

/** Renvoie l'identifiant de la ligne créée dans Supabase (null hors Supabase). */
async function stocker(table: Table, enregistrement: Record<string, unknown>): Promise<number | null> {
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
        Prefer: "return=representation",
      },
      body: JSON.stringify(enregistrement),
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`Supabase a refusé l'insertion (${res.status}) : ${await res.text()}`);
    }
    const lignes = (await res.json().catch(() => [])) as { id?: number }[];
    return typeof lignes[0]?.id === "number" ? lignes[0].id : null;
  }

  if (process.env.NODE_ENV !== "production") {
    const dossier = path.join(process.cwd(), ".data");
    await mkdir(dossier, { recursive: true });
    await appendFile(path.join(dossier, `${table}.jsonl`), JSON.stringify(enregistrement) + "\n");
    return null;
  }

  console.warn(`[leads] Supabase non configuré : ${table} écrit uniquement dans les logs.`);
  console.log(`[leads:${table}]`, JSON.stringify(enregistrement));
  return null;
}

/**
 * Prévient l'équipe par e-mail à chaque nouvelle demande ou candidature, à contact@tchintchin.ch
 * - Si NOTIF_WEBHOOK_URL est définie : via le script Google Apps Script « Notifications Tchintchin »
 *   du compte contact@ (envoi Gmail, destinataire fixé dans le script).
 * - Sinon, via Resend si RESEND_API_KEY est définie (à NOTIF_DESTINATAIRE ou contact@) ; sinon rien n'est envoyé.
 * (FormSubmit a été essayé le 11 déc. 2026 : bloqué par son anti-robot depuis Vercel.)
 * Un échec d'envoi n'empêche jamais l'enregistrement de la demande.
 */
async function notifier(table: Table, brut: Record<string, unknown>) {
  // Lieux en clair (noms), et rappel que rien n'est envoyé aux restaurants : c'est l'équipe qui transmet.
  const slugs = typeof brut.lieu === "string" ? brut.lieu.split(",").filter(Boolean) : [];
  const e: Record<string, unknown> =
    table === "demandes" && slugs.length > 0
      ? {
          ...brut,
          lieu: undefined,
          "Lieux choisis (rien ne leur a été envoyé)": slugs.map((s) => getVenue(s)?.nom ?? s).join(", "),
        }
      : brut;
  const lieuSujet = slugs.length > 1 ? `${slugs.length} lieux` : slugs[0] ? (getVenue(slugs[0])?.nom ?? slugs[0]) : "";
  const nom = [e.prenom, e.nom].filter(Boolean).join(" ") || String(e.contact ?? "");
  const sujet =
    table === "demandes"
      ? `Nouvelle demande : ${e.occasion ?? "événement"}${lieuSujet ? ` · ${lieuSujet}` : ""} (${nom || "sans nom"})`
      : `Nouveau restaurant candidat : ${e.etablissement ?? (nom || "sans nom")}`;
  const lignes = Object.entries(e)
    .filter(([, v]) => v !== null && v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0))
    .map(([k, v]) => `${k} : ${Array.isArray(v) ? v.join(", ") : String(v)}`);
  await envoyerAEquipe(sujet, lignes, typeof e.email === "string" ? e.email : "");
}

/** E-mail à l'équipe (contact@), par le script Google ou Resend. Renvoie true si l'envoi a réussi. */
export async function envoyerAEquipe(sujet: string, lignes: string[], email = ""): Promise<boolean> {
  const cle = process.env.RESEND_API_KEY;
  const webhook = process.env.NOTIF_WEBHOOK_URL;
  if (!cle && !webhook) return false;
  const destinataire = process.env.NOTIF_DESTINATAIRE || EMAIL_CONTACT;
  try {
    if (webhook) {
      // Script Google Apps Script du compte contact@ : il envoie l'e-mail depuis Gmail (destinataire fixé dans le script).
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sujet, lignes, email }),
        redirect: "follow",
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      });
      const texte = await res.text();
      const ok = res.ok && texte.trim() === "ok";
      if (!ok) console.error(`[leads] e-mail non envoyé (${res.status}) : ${texte.slice(0, 300)}`);
      return ok;
    }
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.NOTIF_EXPEDITEUR || "Tchintchin <onboarding@resend.dev>",
        to: [destinataire],
        reply_to: email || undefined,
        subject: sujet,
        text: lignes.join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) console.error(`[leads] e-mail non envoyé (${res.status}) : ${await res.text()}`);
    return res.ok;
  } catch (err) {
    console.error("[leads] e-mail non envoyé", err);
    return false;
  }
}
