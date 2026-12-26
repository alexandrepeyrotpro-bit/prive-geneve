import type { Langue } from "./i18n";

export type Occasion = {
  slug: string;
  label: string;
  /** Libellé anglais (site en /en). */
  en: string;
  /** Accroche courte pour la tuile d'occasion. */
  accroche: string;
  /** Photo d'ambiance Akesso (Instagram @akessoagency). */
  image: string;
  /** Cadrage de la photo dans la tuile carrée. */
  cadrage?: string;
};

export const OCCASIONS: Occasion[] = [
  { slug: "entreprise", label: "Repas / sortie d'entreprise", en: "Team dinner / company outing", accroche: "Séminaire, fin d'année, team building", image: "/ambiance/chef.jpg", cadrage: "50% 45%" },
  { slug: "anniversaire", label: "Anniversaire", en: "Birthday", accroche: "De 20 à 200 invités", image: "/ambiance/amies-a-table.jpg", cadrage: "50% 40%" },
  { slug: "evjf-evg", label: "EVJF / EVG", en: "Hen / stag party", accroche: "Apéro, dîner, soirée", image: "/ambiance/saint-jacques.jpg", cadrage: "50% 55%" },
];

/**
 * Occasions proposées seulement dans le formulaire de demande (pas de page /occasions dédiée).
 * Baptême ajouté le 18 déc. 2026 (demande d'Alexandre, après une 1re demande de baptême classée en « Autre »).
 * Les fiches des lieux ne les listent pas : comme « Autre », elles n'excluent aucun lieu (voir src/lib/routage.ts).
 */
export const OCCASIONS_FORMULAIRE = [{ slug: "bapteme", label: "Baptême", en: "Christening" }];

export const OCCASION_AUTRE = { slug: "autre", label: "Autre occasion", en: "Something else" };

/** Libellé d'une option dans la langue de la page. */
export function libelle(o: { label: string; en: string }, langue: Langue): string {
  return langue === "en" ? o.en : o.label;
}

export function occasionLabel(slug: string | null | undefined, langue: Langue = "fr"): string | undefined {
  if (!slug) return undefined;
  if (slug === OCCASION_AUTRE.slug) return libelle(OCCASION_AUTRE, langue);
  const o = [...OCCASIONS, ...OCCASIONS_FORMULAIRE].find((x) => x.slug === slug);
  return o ? libelle(o, langue) : undefined;
}

export const BUDGETS = [
  { value: "moins-60", label: "Moins de 60 CHF / pers.", en: "Under CHF 60 pp" },
  { value: "60-80", label: "60–80 CHF / pers.", en: "CHF 60–80 pp" },
  { value: "80-120", label: "80–120 CHF / pers.", en: "CHF 80–120 pp" },
  { value: "120-180", label: "120–180 CHF / pers.", en: "CHF 120–180 pp" },
  { value: "plus-180", label: "Plus de 180 CHF / pers.", en: "Over CHF 180 pp" },
  { value: "a-definir", label: "Je ne sais pas encore", en: "Not sure yet" },
];

export function budgetLabel(value: string | null | undefined): string | undefined {
  return BUDGETS.find((b) => b.value === value)?.label;
}

/** Types de cuisine proposés dans le formulaire de demande (plusieurs choix possibles). */
export const CUISINES_DEMANDE = [
  { value: "francaise", label: "Française", en: "French" },
  { value: "italienne", label: "Italienne", en: "Italian" },
  { value: "mediterraneenne", label: "Méditerranéenne", en: "Mediterranean" },
  { value: "fusion", label: "Fusion / du monde", en: "Fusion / world" },
  { value: "tapas-vins", label: "Tapas et vins", en: "Tapas and wine" },
  { value: "latino", label: "Latino", en: "Latin American" },
  { value: "viande", label: "Viande / grill", en: "Meat / grill" },
  { value: "cafe-brunch", label: "Café et brunch", en: "Café and brunch" },
];

/** Types d'établissement proposés dans le formulaire de demande (plusieurs choix possibles). */
export const TYPES_ETABLISSEMENT = [
  { value: "restaurant", label: "Restaurant", en: "Restaurant" },
  { value: "brasserie", label: "Brasserie / bistro", en: "Brasserie / bistro" },
  { value: "gastronomique", label: "Gastronomique", en: "Fine dining" },
  { value: "bar", label: "Bar / bar à cocktails", en: "Bar / cocktail bar" },
  { value: "festif", label: "Festif (musique, soirée)", en: "Party vibe (music, late night)" },
  { value: "terrasse", label: "Terrasse / plein air", en: "Terrace / outdoors" },
  { value: "atypique", label: "Lieu atypique", en: "Unusual venue" },
  { value: "salle-privee", label: "Salle privée", en: "Private room" },
];

/**
 * Localisation (15 déc. 2026) : affichée à part dans le formulaire (« Localisation »), mais envoyée
 * et enregistrée avec les types d'établissement (même champ types_etablissement, pas de colonne en plus).
 */
export const ZONES = [
  { value: "centre-ville", label: "Centre-ville", en: "City centre" },
  { value: "excentre", label: "Excentré", en: "Outside the centre" },
];

/**
 * Choix « Animations et services » masqué dans le formulaire (Alexandre, 13 déc. 2026 :
 * pas encore de prestataires). Remettre à true pour le réafficher.
 */
export const AFFICHER_ANIMATIONS = false;

/** Animations et services souhaités, proposés dans le formulaire de demande (plusieurs choix possibles). */
export const ANIMATIONS = [
  { value: "dj", label: "DJ", en: "DJ" },
  { value: "musicien", label: "Musicien / groupe live", en: "Musician / live band" },
  { value: "magicien", label: "Magicien", en: "Magician" },
  { value: "ecran", label: "Diffusion sur écran (match, projection)", en: "Big screen (match, screening)" },
  { value: "karaoke", label: "Karaoké", en: "Karaoke" },
  { value: "photographe", label: "Photographe / vidéaste", en: "Photographer / videographer" },
  { value: "photobooth", label: "Photobooth", en: "Photo booth" },
  { value: "decoration", label: "Décoration", en: "Decorations" },
  { value: "gateau", label: "Gâteau d'anniversaire", en: "Birthday cake" },
  { value: "micro", label: "Micro / sono pour discours", en: "Mic / sound system for speeches" },
  { value: "vestiaire", label: "Vestiaire", en: "Cloakroom" },
  { value: "animation-enfants", label: "Animation enfants", en: "Kids' entertainment" },
];

/*
 * Infos dont un restaurant a besoin pour faire une offre sans rappeler le client (14 déc. 2026, demande d'Alexandre).
 * Pas de colonne Supabase dédiée : elles sont ajoutées en bloc « Détails pour l'offre » à la fin du champ envies
 * (voir detailsOffre dans src/app/actions.ts), ce qui les met aussi dans l'e-mail envoyé à contact@.
 */
export const FORMATS = [
  { value: "assis", label: "Repas assis", en: "Seated meal" },
  { value: "cocktail", label: "Cocktail dînatoire / apéro debout", en: "Standing cocktail / finger food" },
  { value: "buffet", label: "Buffet", en: "Buffet" },
  { value: "apero", label: "Apéro / boissons seulement", en: "Drinks only" },
  { value: "a-definir", label: "Je ne sais pas encore", en: "Not sure yet" },
];

export const PRIVATISATIONS = [
  { value: "lieu-entier", label: "Tout le lieu rien que pour nous", en: "The whole venue just for us" },
  { value: "salle-privee", label: "Une salle ou un espace privé", en: "A private room or area" },
  { value: "grande-table", label: "Une grande table suffit", en: "A big table is enough" },
  { value: "a-definir", label: "Peu importe", en: "No preference" },
];

export const BOISSONS = [
  { value: "comprises", label: "Boissons comprises dans le budget", en: "Drinks included in the budget" },
  { value: "en-plus", label: "Boissons en plus du budget", en: "Drinks on top of the budget" },
  { value: "sans-alcool", label: "Sans alcool", en: "Alcohol-free" },
  { value: "a-definir", label: "À voir avec le lieu", en: "To discuss with the venue" },
];

export const REGIMES = [
  { value: "vegetarien", label: "Végétarien", en: "Vegetarian" },
  { value: "vegan", label: "Vegan", en: "Vegan" },
  { value: "sans-gluten", label: "Sans gluten", en: "Gluten-free" },
  { value: "halal", label: "Halal", en: "Halal" },
  { value: "casher", label: "Casher", en: "Kosher" },
  { value: "allergies", label: "Allergies (à préciser)", en: "Allergies (tell us more)" },
];

export const BESOINS = [
  { value: "musique", label: "Musique / DJ", en: "Music / DJ" },
  { value: "danse", label: "Piste de danse", en: "Dance floor" },
  { value: "gateau", label: "Gâteau apporté par nous", en: "We bring our own cake" },
  { value: "deco", label: "Déco", en: "Decorations" },
  { value: "ecran", label: "Écran / projecteur", en: "Screen / projector" },
  { value: "micro", label: "Micro / discours", en: "Mic / speeches" },
  { value: "pmr", label: "Accès fauteuil roulant", en: "Wheelchair access" },
  { value: "facture", label: "Facture au nom d'une entreprise", en: "Invoice to a company" },
];
