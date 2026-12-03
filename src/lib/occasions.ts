export type Occasion = {
  slug: string;
  label: string;
  /** Accroche courte pour la tuile d'occasion. */
  accroche: string;
};

export const OCCASIONS: Occasion[] = [
  { slug: "anniversaire", label: "Anniversaire", accroche: "De 20 à 200 invités" },
  { slug: "bar-bat-mitzvah", label: "Bar & Bat-mitzvah", accroche: "Réception et dîner familial" },
  { slug: "bapteme", label: "Baptême", accroche: "Déjeuner ou brunch privé" },
  { slug: "fiancailles", label: "Fiançailles", accroche: "Dîner intime ou grande fête" },
  { slug: "entreprise", label: "Repas d'entreprise", accroche: "Séminaire, fin d'année, client" },
  { slug: "evjf-evg", label: "EVJF / EVG", accroche: "Apéro, dîner, soirée" },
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
