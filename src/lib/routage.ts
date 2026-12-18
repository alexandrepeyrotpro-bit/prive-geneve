/**
 * Lieux qui correspondent aux critères d'un client (13 déc. 2026). Sert au formulaire de demande :
 * dès que le client choisit ses critères, la liste des restaurants qui correspondent s'affiche dessous,
 * et il peut envoyer sa demande à tous ou ouvrir la fiche de l'un d'eux. Code partagé serveur/navigateur.
 *
 * Règles :
 * - Occasion : le lieu doit accueillir cette occasion (« Autre » et « Baptême », absentes des fiches, n'excluent aucun lieu).
 * - Type de cuisine coché : le lieu doit avoir l'une de ces cuisines.
 * - Type d'établissement coché : bar → bars à cocktails ; gastronomique → cuisine gastronomique ;
 *   brasserie → brasseries et bistros ; restaurant → tout sauf les bars. Festif, terrasse et lieu
 *   atypique ne sont pas encore renseignés sur les fiches : ils n'excluent aucun lieu.
 * - Salle privée (14 déc. 2026) : critère qui s'ajoute aux autres (pas un « ou ») : seuls les lieux
 *   avec une salle privée restent.
 * - Centre-ville / Excentré (15 déc. 2026) : critère qui s'ajoute aux autres ; si les deux sont cochés,
 *   il n'exclut rien. Un lieu non classé est exclu dès qu'une zone est choisie.
 * - Capacité : un lieu est exclu seulement si sa capacité est confirmée et trop petite.
 */
export type LieuCritere = {
  slug: string;
  nom: string;
  type: string;
  quartier: string;
  cuisine: string;
  occasions: string[];
  capaciteMax: number;
  capacitesValidees?: boolean;
  /** Le lieu a une salle privée (liste SALLES_PRIVEES de venues.ts). */
  sallePrivee?: boolean;
  /** « centre-ville » ou « excentre » (ZONE_LIEU de venues.ts). */
  zone?: string;
  couverture?: { src: string; alt: string };
};

export type Criteres = {
  occasion?: string;
  invites?: number;
  cuisines?: string[];
  types?: string[];
};

const TYPES: Record<string, (v: LieuCritere) => boolean> = {
  bar: (v) => v.cuisine === "bar-cocktails",
  gastronomique: (v) => v.cuisine === "gastronomique",
  brasserie: (v) => /brasserie|bistro/i.test(v.type),
  restaurant: (v) => v.cuisine !== "bar-cocktails",
};

export function lieuxCorrespondants<T extends LieuCritere>(lieux: T[], c: Criteres): T[] {
  const cuisines = c.cuisines ?? [];
  const types = (c.types ?? []).filter((t) => t in TYPES);
  const sallePrivee = (c.types ?? []).includes("salle-privee");
  const zones: string[] = (c.types ?? []).filter((t) => t === "centre-ville" || t === "excentre");
  const invites = c.invites && Number.isFinite(c.invites) ? c.invites : 0;

  return lieux.filter(
    (v) =>
      (!c.occasion || c.occasion === "autre" || c.occasion === "bapteme" || v.occasions.includes(c.occasion)) &&
      (!sallePrivee || v.sallePrivee) &&
      (zones.length === 0 || zones.length === 2 || (v.zone !== undefined && zones.includes(v.zone))) &&
      !(v.capacitesValidees && v.capaciteMax > 0 && invites > v.capaciteMax) &&
      (cuisines.length === 0 ||
        cuisines.includes(v.cuisine) ||
        // « Gastronomique » et « Bar » sont des types dans le formulaire, mais des cuisines sur les fiches.
        (v.cuisine === "gastronomique" && types.includes("gastronomique")) ||
        (v.cuisine === "bar-cocktails" && types.includes("bar"))) &&
      (types.length === 0 || types.some((t) => TYPES[t](v))),
  );
}
