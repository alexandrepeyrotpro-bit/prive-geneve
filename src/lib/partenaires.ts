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
  /** Fiche du lieu sur le site (lien du logo). */
  slug: string;
};

export const PARTENAIRES: Partenaire[] = [
  { nom: "Brasserie L'Odéon", logo: "/partenaires/odeon.png", slug: "l-odeon", largeur: 308 },
  { nom: "Le Patio Rive Gauche", logo: "/partenaires/le-patio.png", slug: "le-patio", largeur: 516 },
  { nom: "Alma", logo: "/partenaires/alma.png", slug: "alma", largeur: 487 },
  { nom: "Ciro Trattoria", logo: "/partenaires/ciro-trattoria.png", slug: "ciro-trattoria", largeur: 132, echelle: 1.35 },
  { nom: "Ciro Pizzeria", logo: "/partenaires/ciro-pizzeria.png", slug: "ciro-pizzeria", largeur: 268 },
  { nom: "MÙ Restaurant", logo: "/partenaires/mu.png", slug: "mu", largeur: 299 },
  { nom: "Fresha", logo: "/partenaires/fresha.png", slug: "fresha", largeur: 533 },
  { nom: "Les Trois Verres", logo: "/partenaires/trois-verres.png", slug: "les-trois-verres", largeur: 399 },
  { nom: "Le Boléro", logo: "/partenaires/bolero.png", slug: "le-bolero", largeur: 334 },
  { nom: "Silex", logo: "/partenaires/silex.png", slug: "silex", largeur: 278 },
  { nom: "Café Cuba", logo: "/partenaires/cafe-cuba.png", slug: "cafe-cuba", largeur: 160, echelle: 1.25 },
  { nom: "Kiosque des Bastions", logo: "/partenaires/kiosque-des-bastions.png", slug: "kiosque-des-bastions", largeur: 471 },
];
