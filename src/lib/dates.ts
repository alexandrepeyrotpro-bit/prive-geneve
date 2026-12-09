/** Délai minimum entre la demande et l'événement (Alexandre, 9 déc. 2026 : pas de date à moins de 48 h). */
export const DELAI_MINIMUM_JOURS = 2;

/** Première date d'événement possible (AAAA-MM-JJ) : aujourd'hui à Genève + 2 jours. */
export function dateMinimaleEvenement(maintenant: Date = new Date()): string {
  const aujourdhui = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich" }).format(maintenant);
  const d = new Date(`${aujourdhui}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + DELAI_MINIMUM_JOURS);
  return d.toISOString().slice(0, 10);
}
