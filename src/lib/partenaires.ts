/**
 * Restaurants partenaires affichés dans le bandeau défilant de l'accueil.
 * Logos fournis par Alexandre le 8 déc. 2026, passés en craie blanche
 * (public/partenaires/<slug>.png, générés depuis les fichiers d'origine).
 * La Chaumière n'y est pas encore : logo manquant.
 */
export type Partenaire = {
  nom: string;
  logo: string;
  /** Largeur et hauteur du PNG (hauteur 160 px), pour éviter les sauts de mise en page. */
  largeur: number;
  /** Hauteur d'affichage relative : les logos carrés ou hauts sont un peu agrandis. */
  echelle?: number;
};

export const PARTENAIRES: Partenaire[] = [
  { nom: "Brasserie L'Odéon", logo: "/partenaires/odeon.png", largeur: 308 },
  { nom: "Le Patio Rive Gauche", logo: "/partenaires/le-patio.png", largeur: 516 },
  { nom: "Alma", logo: "/partenaires/alma.png", largeur: 487 },
  { nom: "Ciro Trattoria", logo: "/partenaires/ciro-trattoria.png", largeur: 132, echelle: 1.35 },
  { nom: "Ciro Pizzeria", logo: "/partenaires/ciro-pizzeria.png", largeur: 268 },
  { nom: "MÙ Restaurant", logo: "/partenaires/mu.png", largeur: 299 },
  { nom: "Fresha", logo: "/partenaires/fresha.png", largeur: 533 },
  { nom: "Les Trois Verres", logo: "/partenaires/trois-verres.png", largeur: 399 },
  { nom: "Le Boléro", logo: "/partenaires/bolero.png", largeur: 334 },
  { nom: "Silex", logo: "/partenaires/silex.png", largeur: 278 },
  { nom: "Café Cuba", logo: "/partenaires/cafe-cuba.png", largeur: 160, echelle: 1.25 },
  { nom: "Kiosque des Bastions", logo: "/partenaires/kiosque-des-bastions.png", largeur: 471 },
];
