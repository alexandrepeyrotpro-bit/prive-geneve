import { VENUES, type Venue } from "@/lib/venues";

/**
 * Routage automatique des demandes sans lieu précis (accueil, page devis), 13 déc. 2026.
 * Chaque demande est transmise aux lieux qui correspondent aux critères cochés ; la liste est
 * enregistrée (table transmissions) et compte dans l'espace de chaque restaurant concerné.
 * Elle figure aussi dans l'e-mail de notification, pour que ce qui est transmis = ce qui est compté.
 *
 * Règles :
 * - Type de cuisine coché : le lieu doit avoir l'une de ces cuisines.
 * - Type d'établissement coché : bar → bars à cocktails ; gastronomique → cuisine gastronomique ;
 *   brasserie → brasseries et bistros ; restaurant → tout sauf les bars. Festif, terrasse et lieu
 *   atypique ne sont pas encore renseignés sur les fiches : ils n'excluent aucun lieu.
 * - Capacité : un lieu est exclu seulement si sa capacité est confirmée et trop petite.
 * - Si aucun lieu ne correspond à tout, on garde ceux qui ont la bonne cuisine, puis tous les lieux.
 */
const TYPES: Record<string, (v: Venue) => boolean> = {
  bar: (v) => v.cuisine === "bar-cocktails",
  gastronomique: (v) => v.cuisine === "gastronomique",
  brasserie: (v) => /brasserie|bistro/i.test(v.type),
  restaurant: (v) => v.cuisine !== "bar-cocktails",
};

export function lieuxPourDemande(d: {
  cuisines?: string | null;
  types_etablissement?: string | null;
  invites: number;
}): string[] {
  const cuisines = (d.cuisines ?? "").split(",").filter(Boolean);
  const types = (d.types_etablissement ?? "").split(",").filter((t) => t in TYPES);

  const capaciteOk = (v: Venue) => !(v.capacitesValidees && v.capaciteMax > 0 && d.invites > v.capaciteMax);
  const cuisineOk = (v: Venue) =>
    cuisines.length === 0 ||
    cuisines.includes(v.cuisine) ||
    // « Gastronomique » et « Bar » sont des types dans le formulaire, mais des cuisines sur les fiches.
    (v.cuisine === "gastronomique" && types.includes("gastronomique")) ||
    (v.cuisine === "bar-cocktails" && types.includes("bar"));
  const typeOk = (v: Venue) => types.length === 0 || types.some((t) => TYPES[t](v));

  const candidats = VENUES.filter(capaciteOk);
  for (const filtre of [(v: Venue) => cuisineOk(v) && typeOk(v), cuisineOk, () => true]) {
    const lieux = candidats.filter(filtre);
    if (lieux.length > 0) return lieux.map((v) => v.slug);
  }
  return [];
}
