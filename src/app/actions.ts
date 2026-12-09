"use server";

import { enregistrer } from "@/lib/leads";
import { ANIMATIONS, BUDGETS, CUISINES_DEMANDE, OCCASIONS, OCCASION_AUTRE, TYPES_ETABLISSEMENT } from "@/lib/occasions";
import { getVenue } from "@/lib/venues";
import { dateMinimaleEvenement } from "@/lib/dates";

export type EtatFormulaire = {
  statut: "initial" | "succes" | "erreur";
  message?: string;
  erreurs?: Record<string, string>;
  valeurs?: Record<string, string>;
  /** Change à chaque réponse pour remonter le formulaire avec les valeurs saisies. */
  cle?: number;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function texte(fd: FormData, cle: string, max = 500) {
  return String(fd.get(cle) ?? "").trim().slice(0, max);
}

function valeursDe(fd: FormData): Record<string, string> {
  const v: Record<string, string> = {};
  for (const [k, val] of fd.entries()) {
    if (typeof val === "string" && !k.startsWith("$")) v[k] = val;
  }
  // Plusieurs lieux cochés : on les garde tous.
  v.lieu = lieuxDe(fd).join(",");
  v.cuisines = choixDe(fd, "cuisines", CUISINES_DEMANDE).join(",");
  v.types_etablissement = choixDe(fd, "types_etablissement", TYPES_ETABLISSEMENT).join(",");
  v.animations = choixDe(fd, "animations", ANIMATIONS).join(",");
  return v;
}

/** Cases cochées d'une liste fermée (valeurs valides, sans doublon). */
function choixDe(fd: FormData, cle: string, liste: { value: string }[]): string[] {
  const ok = new Set(liste.map((x) => x.value));
  const vals = fd
    .getAll(cle)
    .flatMap((x) => String(x).split(","))
    .map((x) => x.trim())
    .filter((x) => ok.has(x));
  return [...new Set(vals)];
}

/** Lieux cochés (slugs valides, sans doublon), dans l'ordre du formulaire. */
function lieuxDe(fd: FormData): string[] {
  const slugs = fd
    .getAll("lieu")
    .flatMap((x) => String(x).split(","))
    .map((x) => x.trim())
    .filter((x) => x && getVenue(x));
  return [...new Set(slugs)].slice(0, 20);
}

export async function envoyerDemande(
  _precedent: EtatFormulaire,
  fd: FormData,
): Promise<EtatFormulaire> {
  // Champ piège anti-robots : invisible pour les humains.
  if (texte(fd, "site_web")) return { statut: "succes" };

  const donnees = {
    occasion: texte(fd, "occasion", 40),
    date_evenement: fd.get("date_inconnue") === "on" ? null : texte(fd, "date", 10),
    date_flexible: fd.get("date_flexible") === "on",
    invites: Number.parseInt(texte(fd, "invites", 5), 10),
    budget: texte(fd, "budget", 20),
    lieu: lieuxDe(fd).join(",") || null,
    cuisines: choixDe(fd, "cuisines", CUISINES_DEMANDE).join(",") || null,
    types_etablissement: choixDe(fd, "types_etablissement", TYPES_ETABLISSEMENT).join(",") || null,
    animations: choixDe(fd, "animations", ANIMATIONS).join(",") || null,
    envies: texte(fd, "envies", 2000) || null,
    prenom: texte(fd, "prenom", 80),
    nom: texte(fd, "nom", 80),
    email: texte(fd, "email", 160).toLowerCase(),
    telephone: texte(fd, "telephone", 40),
    consentement: fd.get("consentement") === "on",
    source: texte(fd, "source", 80) || null,
  };

  const erreurs: Record<string, string> = {};
  const occasionsValides = [...OCCASIONS.map((o) => o.slug), OCCASION_AUTRE.slug];
  if (!occasionsValides.includes(donnees.occasion)) erreurs.occasion = "Choisissez une occasion.";
  if (donnees.date_evenement === null) {
    // « Je ne sais pas encore » : pas de date.
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(donnees.date_evenement)) {
    erreurs.date = "Indiquez une date ou cochez « Je ne sais pas encore ».";
  } else if (donnees.date_evenement < dateMinimaleEvenement()) {
    erreurs.date = "Prévoyez au moins 48 h : les lieux ont besoin d'un peu de temps pour mettre les petits plats dans les grands.";
  }
  if (!Number.isFinite(donnees.invites) || donnees.invites < 2 || donnees.invites > 2000) {
    erreurs.invites = "Indiquez un nombre d'invités (2 minimum).";
  }
  if (!BUDGETS.some((b) => b.value === donnees.budget)) erreurs.budget = "Choisissez un budget.";
  if (!donnees.prenom) erreurs.prenom = "Indiquez votre prénom.";
  if (!donnees.nom) erreurs.nom = "Indiquez votre nom.";
  if (!EMAIL.test(donnees.email)) erreurs.email = "Indiquez un e-mail valide.";
  if (donnees.telephone.replace(/\D/g, "").length < 9) {
    erreurs.telephone = "Indiquez un numéro de téléphone.";
  }
  if (!donnees.consentement) {
    erreurs.consentement = "Votre accord est nécessaire pour transmettre la demande aux lieux.";
  }

  if (Object.keys(erreurs).length > 0) {
    return { statut: "erreur", erreurs, valeurs: valeursDe(fd), cle: Date.now(), message: "Quelques champs sont à compléter." };
  }

  try {
    await enregistrer("demandes", donnees);
  } catch (e) {
    console.error("[demande]", e);
    return {
      statut: "erreur",
      valeurs: valeursDe(fd),
      cle: Date.now(),
      message: "La demande n'a pas pu être envoyée. Réessayez dans un instant.",
    };
  }
  return { statut: "succes" };
}

export async function envoyerCandidature(
  _precedent: EtatFormulaire,
  fd: FormData,
): Promise<EtatFormulaire> {
  if (texte(fd, "site_web")) return { statut: "succes" };

  const donnees = {
    etablissement: texte(fd, "etablissement", 120),
    contact: texte(fd, "contact", 120),
    email: texte(fd, "email", 160).toLowerCase(),
    telephone: texte(fd, "telephone", 40),
    quartier: texte(fd, "quartier", 80) || null,
    capacite: Number.parseInt(texte(fd, "capacite", 5), 10) || null,
    message: texte(fd, "message", 2000) || null,
  };

  const erreurs: Record<string, string> = {};
  if (!donnees.etablissement) erreurs.etablissement = "Indiquez le nom de l'établissement.";
  if (!donnees.contact) erreurs.contact = "Indiquez votre nom.";
  if (!EMAIL.test(donnees.email)) erreurs.email = "Indiquez un e-mail valide.";
  if (donnees.telephone.replace(/\D/g, "").length < 9) {
    erreurs.telephone = "Indiquez un numéro de téléphone.";
  }

  if (Object.keys(erreurs).length > 0) {
    return { statut: "erreur", erreurs, valeurs: valeursDe(fd), cle: Date.now(), message: "Quelques champs sont à compléter." };
  }

  try {
    await enregistrer("partenaires", donnees);
  } catch (e) {
    console.error("[candidature]", e);
    return {
      statut: "erreur",
      valeurs: valeursDe(fd),
      cle: Date.now(),
      message: "L'envoi n'a pas pu aboutir. Réessayez dans un instant.",
    };
  }
  return { statut: "succes" };
}
