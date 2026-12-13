"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { creerCode, deconnecter, estAdminConnecte } from "@/lib/admin";
import { ADMIN, lieuDuJeton } from "@/lib/espace";
import { envoyerAEquipe } from "@/lib/leads";
import { supabase } from "@/lib/supabase";
import { SITE_URL } from "@/lib/site";
import { getVenue } from "@/lib/venues";

export type EtatConnexion = { statut: "initial" | "envoye" | "erreur" };

/** Envoie un lien de connexion à usage unique (15 min) à contact@tchintchin.ch. */
export async function demanderConnexion(_p: EtatConnexion, fd: FormData): Promise<EtatConnexion> {
  const espace = String(fd.get("espace") ?? "");
  if ((await lieuDuJeton(espace)) !== ADMIN) return { statut: "erreur" };
  const code = await creerCode();
  if (!code) return { statut: "erreur" };
  const h = await headers();
  const hote = h.get("x-forwarded-host") ?? h.get("host");
  const base = hote && !hote.startsWith("localhost") ? `https://${hote}` : SITE_URL;
  const ok = await envoyerAEquipe("Connexion à l'espace admin Tchintchin", [
    "Pour ouvrir l'espace admin, cliquez sur ce lien (valable 15 minutes, une seule fois) :",
    `${base}/api/admin/connexion?code=${code}&espace=${espace}`,
    "",
    "Si vous n'avez rien demandé, ignorez ce message : personne ne peut entrer sans ce lien.",
  ]);
  return { statut: ok ? "envoye" : "erreur" };
}

/** Remplace le lien privé d'un restaurant (l'ancien ne marche plus), par exemple s'il a circulé. */
export async function regenererLien(fd: FormData) {
  const espace = String(fd.get("espace") ?? "");
  const lieu = String(fd.get("lieu") ?? "");
  if ((await lieuDuJeton(espace)) !== ADMIN || !(await estAdminConnecte()) || !getVenue(lieu)) return;
  // Le nouveau jeton est créé au prochain affichage de la page admin.
  await supabase(`acces_espace?lieu=eq.${encodeURIComponent(lieu)}`, { method: "DELETE" });
  revalidatePath(`/espace/${espace}`);
}

export async function seDeconnecter(fd: FormData) {
  const espace = String(fd.get("espace") ?? "");
  await deconnecter();
  revalidatePath(`/espace/${espace}`);
}
