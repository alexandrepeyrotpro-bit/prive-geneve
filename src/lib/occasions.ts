export type Occasion = {
  slug: string;
  label: string;
  /** Accroche courte pour la tuile d'occasion. */
  accroche: string;
  /** Photo d'ambiance Akesso (Instagram @akessoagency). */
  image: string;
  /** Cadrage de la photo dans la tuile carrée. */
  cadrage?: string;
};

export const OCCASIONS: Occasion[] = [
  { slug: "entreprise", label: "Repas / sortie d'entreprise", accroche: "Séminaire, fin d'année, team building", image: "/ambiance/chef.jpg", cadrage: "50% 45%" },
  { slug: "anniversaire", label: "Anniversaire", accroche: "De 20 à 200 invités", image: "/ambiance/amies-a-table.jpg", cadrage: "50% 40%" },
  { slug: "evjf-evg", label: "EVJF / EVG", accroche: "Apéro, dîner, soirée", image: "/ambiance/saint-jacques.jpg", cadrage: "50% 55%" },
];

export const OCCASION_AUTRE = { slug: "autre", label: "Autre occasion" };

export function occasionLabel(slug: string | null | undefined): string | undefined {
  if (!slug) return undefined;
  if (slug === OCCASION_AUTRE.slug) return OCCASION_AUTRE.label;
  return OCCASIONS.find((o) => o.slug === slug)?.label;
}

export const BUDGETS = [
  { value: "moins-60", label: "Moins de 60 CHF / pers." },
  { value: "60-80", label: "60–80 CHF / pers." },
  { value: "80-120", label: "80–120 CHF / pers." },
  { value: "120-180", label: "120–180 CHF / pers." },
  { value: "plus-180", label: "Plus de 180 CHF / pers." },
  { value: "a-definir", label: "Je ne sais pas encore" },
];

export function budgetLabel(value: string | null | undefined): string | undefined {
  return BUDGETS.find((b) => b.value === value)?.label;
}

/** Types de cuisine proposés dans le formulaire de demande (plusieurs choix possibles). */
export const CUISINES_DEMANDE = [
  { value: "francaise", label: "Française" },
  { value: "italienne", label: "Italienne" },
  { value: "mediterraneenne", label: "Méditerranéenne" },
  { value: "fusion", label: "Fusion / du monde" },
  { value: "tapas-vins", label: "Tapas et vins" },
  { value: "latino", label: "Latino" },
  { value: "viande", label: "Viande / grill" },
  { value: "cafe-brunch", label: "Café et brunch" },
];

/** Types d'établissement proposés dans le formulaire de demande (plusieurs choix possibles). */
export const TYPES_ETABLISSEMENT = [
  { value: "restaurant", label: "Restaurant" },
  { value: "brasserie", label: "Brasserie / bistro" },
  { value: "gastronomique", label: "Gastronomique" },
  { value: "bar", label: "Bar / bar à cocktails" },
  { value: "festif", label: "Festif (musique, soirée)" },
  { value: "terrasse", label: "Terrasse / plein air" },
  { value: "atypique", label: "Lieu atypique" },
];

/** Animations et services souhaités, proposés dans le formulaire de demande (plusieurs choix possibles). */
export const ANIMATIONS = [
  { value: "dj", label: "DJ" },
  { value: "musicien", label: "Musicien / groupe live" },
  { value: "magicien", label: "Magicien" },
  { value: "ecran", label: "Diffusion sur écran (match, projection)" },
  { value: "karaoke", label: "Karaoké" },
  { value: "photographe", label: "Photographe / vidéaste" },
  { value: "photobooth", label: "Photobooth" },
  { value: "decoration", label: "Décoration" },
  { value: "gateau", label: "Gâteau d'anniversaire" },
  { value: "micro", label: "Micro / sono pour discours" },
  { value: "vestiaire", label: "Vestiaire" },
  { value: "animation-enfants", label: "Animation enfants" },
];
