/**
 * Formules d'abonnement des restaurants (tarifs fixés par Alexandre le 13 déc. 2026).
 * La page /restaurants fait foi : toute modification des formules se fait ici.
 */
export type Formule = {
  id: "apero" | "grand-cru";
  nom: string;
  prixMensuelCHF: number;
  recommande: boolean;
};

export const FORMULES: Formule[] = [
  { id: "apero", nom: "Apéro", prixMensuelCHF: 69, recommande: false },
  { id: "grand-cru", nom: "Grand Cru", prixMensuelCHF: 119, recommande: true },
];

export const OFFRE = {
  /** Offre de lancement : premiers mois offerts, sans engagement. */
  moisOfferts: 2,
  /** Paiement mois par mois (Alexandre, 14 déc. 2026). */
  preavisMois: 2,
  /** Shooting Akesso en option payante, pour toutes les formules (Alexandre, 15 déc. 2026). */
  prixShootingCHF: 350,
  photosLieu: 5,
  photosPlats: 10,
};
