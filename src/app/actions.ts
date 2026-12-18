"use server";

import { enregistrer } from "@/lib/leads";
import { ANIMATIONS, BESOINS, BOISSONS, BUDGETS, CUISINES_DEMANDE, FORMATS, OCCASIONS, OCCASIONS_FORMULAIRE, OCCASION_AUTRE, PRIVATISATIONS, REGIMES, TYPES_ETABLISSEMENT, ZONES } from "@/lib/occasions";
import { getVenue } from "@/lib/venues";
import { dateMinimaleEvenement } from "@/lib/dates";
import { estLangue, type Langue } from "@/lib/i18n";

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

/** Langue du formulaire (champ caché), pour répondre dans la bonne langue. */
function langueDe(fd: FormData): Langue {
  const l = fd.get("langue");
  return estLangue(l) ? l : "fr";
}

/**
 * Source de la visite (UTM ou site d'origine, voir src/components/Suivi.tsx), ajoutée à la source
 * de la demande : « accueil-recherche | source=google medium=cpc campaign=noel ». Pas de colonne
 * à part dans Supabase, pour ne rien casser si le schéma n'est pas modifié.
 */
function suiviDe(fd: FormData) {
  return texte(fd, "suivi", 300).replace(/[^\p{L}\p{N} =._\-/:+%|]/gu, "").trim();
}

function avecSuivi(source: string | null, suivi: string) {
  if (!suivi) return source;
  return `${source ?? "page-demande"} | ${suivi}`.slice(0, 400);
}

/** Demandes venues du site anglais : la source est préfixée « en- » pour les compter à part. */
function sourceAvecLangue(source: string | null, langue: Langue) {
  if (langue === "fr") return source;
  return `en-${source ?? "page-demande"}`;
}

const MESSAGES = {
  fr: {
    occasion: "Choisissez une occasion.",
    dateManquante: "Indiquez une date ou cochez « Je ne sais pas encore ».",
    date48h: "Prévoyez au moins 48 h : les lieux ont besoin d'un peu de temps pour mettre les petits plats dans les grands.",
    invites: "Indiquez un nombre d'invités (2 minimum).",
    budget: "Choisissez un budget.",
    format: "Choisissez un format (repas assis, cocktail…).",
    envies: "Décrivez votre événement en quelques mots (10 caractères minimum).",
    prenom: "Indiquez votre prénom.",
    nom: "Indiquez votre nom.",
    email: "Indiquez un e-mail valide.",
    telephone: "Indiquez un numéro de téléphone.",
    consentement: "Votre accord est nécessaire pour transmettre la demande aux lieux.",
    incomplet: "Quelques champs sont à compléter.",
    echecDemande: "La demande n'a pas pu être envoyée. Réessayez dans un instant.",
    etablissement: "Indiquez le nom de l'établissement.",
    contact: "Indiquez votre nom.",
    echecCandidature: "L'envoi n'a pas pu aboutir. Réessayez dans un instant.",
  },
  en: {
    occasion: "Pick an occasion.",
    dateManquante: "Pick a date or tick “Not sure yet”.",
    date48h: "Give the venues at least 48 hours: they need a little time to roll out the red carpet.",
    invites: "Enter a number of guests (2 minimum).",
    budget: "Pick a budget.",
    format: "Pick a format (seated meal, cocktail…).",
    envies: "Tell us about your event in a few words (10 characters minimum).",
    prenom: "Enter your first name.",
    nom: "Enter your last name.",
    email: "Enter a valid email address.",
    telephone: "Enter a phone number.",
    consentement: "We need your consent to pass your request on to the venues.",
    incomplet: "A few fields still need filling in.",
    echecDemande: "Your request couldn't be sent. Please try again in a moment.",
    etablissement: "Enter the name of your venue.",
    contact: "Enter your name.",
    echecCandidature: "That didn't go through. Please try again in a moment.",
  },
};

function valeursDe(fd: FormData): Record<string, string> {
  const v: Record<string, string> = {};
  for (const [k, val] of fd.entries()) {
    if (typeof val === "string" && !k.startsWith("$")) v[k] = val;
  }
  // Plusieurs lieux cochés : on les garde tous.
  v.lieu = lieuxDe(fd).join(",");
  v.cuisines = choixDe(fd, "cuisines", CUISINES_DEMANDE).join(",");
  v.types_etablissement = choixDe(fd, "types_etablissement", [...TYPES_ETABLISSEMENT, ...ZONES]).join(",");
  v.animations = choixDe(fd, "animations", ANIMATIONS).join(",");
  v.regimes = choixDe(fd, "regimes", REGIMES).join(",");
  v.besoins = choixDe(fd, "besoins", BESOINS).join(",");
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

/**
 * Infos pour l'offre du restaurant (format, horaires, boissons, privatisation, enfants, régimes, besoins,
 * entreprise), en lignes lisibles et en français : elles vont dans Supabase (champ envies) et dans l'e-mail à contact@.
 */
function detailsOffre(fd: FormData): string {
  const un = (cle: string, liste: { value: string; label: string }[]) =>
    liste.find((o) => o.value === texte(fd, cle, 20))?.label;
  const plusieurs = (cle: string, liste: { value: string; label: string }[]) =>
    choixDe(fd, cle, liste)
      .map((x) => liste.find((o) => o.value === x)?.label)
      .join(", ");
  const heure = (cle: string) => (/^\d{2}:\d{2}$/.test(texte(fd, cle, 5)) ? texte(fd, cle, 5).replace(":", " h ") : "");
  const debut = heure("heure_debut");
  const fin = heure("heure_fin");
  const enfants = Number.parseInt(texte(fd, "enfants", 5), 10);
  const lignes: [string, string | undefined][] = [
    ["Format", un("format", FORMATS)],
    ["Horaires", debut || fin ? `${debut ? `de ${debut}` : ""}${debut && fin ? " " : ""}${fin ? `jusqu'à ${fin}` : ""}` : undefined],
    ["Boissons", un("boissons", BOISSONS)],
    ["Privatisation", un("privatisation", PRIVATISATIONS)],
    ["Dont enfants", enfants > 0 ? String(enfants) : undefined],
    ["Régimes", plusieurs("regimes", REGIMES)],
    ["Besoins sur place", plusieurs("besoins", BESOINS)],
    ["Entreprise", texte(fd, "entreprise", 120)],
  ];
  const remplies = lignes.filter(([, val]) => val);
  return remplies.length > 0 ? ["— Détails pour l'offre —", ...remplies.map(([k, val]) => `${k} : ${val}`)].join("\n") : "";
}

export async function envoyerDemande(
  _precedent: EtatFormulaire,
  fd: FormData,
): Promise<EtatFormulaire> {
  // Champ piège anti-robots : invisible pour les humains.
  if (texte(fd, "site_web")) return { statut: "succes" };
  const langue = langueDe(fd);
  const m = MESSAGES[langue];

  const donnees = {
    occasion: texte(fd, "occasion", 40),
    date_evenement: fd.get("date_inconnue") === "on" ? null : texte(fd, "date", 10),
    date_flexible: fd.get("date_flexible") === "on",
    invites: Number.parseInt(texte(fd, "invites", 5), 10),
    budget: texte(fd, "budget", 20),
    // Restaurants cochés par le client dans la liste de ceux qui correspondent (14 déc. 2026).
    lieu: lieuxDe(fd).join(",") || null,
    cuisines: choixDe(fd, "cuisines", CUISINES_DEMANDE).join(",") || null,
    types_etablissement: choixDe(fd, "types_etablissement", [...TYPES_ETABLISSEMENT, ...ZONES]).join(",") || null,
    animations: choixDe(fd, "animations", ANIMATIONS).join(",") || null,
    // Description du client, puis le bloc des infos utiles au restaurant pour faire son offre (14 déc. 2026).
    envies: [texte(fd, "envies", 2000), detailsOffre(fd)].filter(Boolean).join("\n\n") || null,
    prenom: texte(fd, "prenom", 80),
    nom: texte(fd, "nom", 80),
    email: texte(fd, "email", 160).toLowerCase(),
    telephone: texte(fd, "telephone", 40),
    consentement: fd.get("consentement") === "on",
    source: avecSuivi(sourceAvecLangue(texte(fd, "source", 80) || null, langue), suiviDe(fd)),
  };

  const erreurs: Record<string, string> = {};
  const occasionsValides = [...OCCASIONS, ...OCCASIONS_FORMULAIRE, OCCASION_AUTRE].map((o) => o.slug);
  if (!occasionsValides.includes(donnees.occasion)) erreurs.occasion = m.occasion;
  if (donnees.date_evenement === null) {
    // « Je ne sais pas encore » : pas de date.
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(donnees.date_evenement)) {
    erreurs.date = m.dateManquante;
  } else if (donnees.date_evenement < dateMinimaleEvenement()) {
    erreurs.date = m.date48h;
  }
  if (!Number.isFinite(donnees.invites) || donnees.invites < 2 || donnees.invites > 2000) {
    erreurs.invites = m.invites;
  }
  if (!BUDGETS.some((b) => b.value === donnees.budget)) erreurs.budget = m.budget;
  if (!FORMATS.some((f) => f.value === texte(fd, "format", 20))) erreurs.format = m.format;
  // Description obligatoire depuis le 13 déc. 2026 (demande d'Alexandre).
  if (texte(fd, "envies", 2000).length < 10) erreurs.envies = m.envies;
  if (!donnees.prenom) erreurs.prenom = m.prenom;
  if (!donnees.nom) erreurs.nom = m.nom;
  if (!EMAIL.test(donnees.email)) erreurs.email = m.email;
  if (donnees.telephone.replace(/\D/g, "").length < 9) {
    erreurs.telephone = m.telephone;
  }
  if (!donnees.consentement) {
    erreurs.consentement = m.consentement;
  }

  if (Object.keys(erreurs).length > 0) {
    return { statut: "erreur", erreurs, valeurs: valeursDe(fd), cle: Date.now(), message: m.incomplet };
  }

  try {
    await enregistrer("demandes", donnees);
  } catch (e) {
    console.error("[demande]", e);
    return {
      statut: "erreur",
      valeurs: valeursDe(fd),
      cle: Date.now(),
      message: m.echecDemande,
    };
  }
  return { statut: "succes" };
}

export async function envoyerCandidature(
  _precedent: EtatFormulaire,
  fd: FormData,
): Promise<EtatFormulaire> {
  if (texte(fd, "site_web")) return { statut: "succes" };
  const langue = langueDe(fd);
  const m = MESSAGES[langue];

  const donnees = {
    etablissement: texte(fd, "etablissement", 120),
    contact: texte(fd, "contact", 120),
    email: texte(fd, "email", 160).toLowerCase(),
    telephone: texte(fd, "telephone", 40),
    quartier: texte(fd, "quartier", 80) || null,
    capacite: Number.parseInt(texte(fd, "capacite", 5), 10) || null,
    // Pas de colonne langue dans Supabase : les candidatures du site anglais sont marquées [EN].
    message: langue === "en" ? `[EN] ${texte(fd, "message", 2000)}`.trim() : texte(fd, "message", 2000) || null,
  };
  // Pas de colonne source pour les candidatures : la source de la visite va en fin de message.
  const suivi = suiviDe(fd);
  if (suivi) donnees.message = `${donnees.message ?? ""}\n[${suivi}]`.trim();

  const erreurs: Record<string, string> = {};
  if (!donnees.etablissement) erreurs.etablissement = m.etablissement;
  if (!donnees.contact) erreurs.contact = m.contact;
  if (!EMAIL.test(donnees.email)) erreurs.email = m.email;
  if (donnees.telephone.replace(/\D/g, "").length < 9) {
    erreurs.telephone = m.telephone;
  }

  if (Object.keys(erreurs).length > 0) {
    return { statut: "erreur", erreurs, valeurs: valeursDe(fd), cle: Date.now(), message: m.incomplet };
  }

  try {
    await enregistrer("partenaires", donnees);
  } catch (e) {
    console.error("[candidature]", e);
    return {
      statut: "erreur",
      valeurs: valeursDe(fd),
      cle: Date.now(),
      message: m.echecCandidature,
    };
  }
  return { statut: "succes" };
}
