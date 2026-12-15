import { aSallePrivee, localiser, VENUES, zoneDe } from "@/lib/venues";
import type { Langue } from "@/lib/i18n";
import type { LieuCritere } from "@/lib/routage";

/** Version légère des lieux pour le formulaire de demande (liste des restaurants qui correspondent). */
export function lieuxPourFormulaire(langue: Langue): LieuCritere[] {
  return VENUES.map((brut) => {
    const v = localiser(brut, langue);
    return {
      slug: v.slug,
      nom: v.nom,
      type: v.type,
      quartier: v.quartier,
      cuisine: v.cuisine,
      occasions: v.occasions,
      capaciteMax: v.capaciteMax,
      capacitesValidees: v.capacitesValidees,
      sallePrivee: aSallePrivee(v),
      zone: zoneDe(v),
      couverture: v.couverture ?? v.photos?.[0],
    };
  });
}
