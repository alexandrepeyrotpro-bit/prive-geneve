/**
 * Restaurants partenaires affichés dans le bandeau défilant de l'accueil
 * (liste donnée par Alexandre le 8 déc. 2026).
 * En attendant leurs vrais logos, chaque nom est dessiné à la craie,
 * comme le logo Tchin ! Tchin !, avec une police qui évoque son style.
 */
export type Partenaire = {
  nom: string;
  police: "logo" | "italiana" | "playfair" | "pacifico" | "sans";
  italique?: boolean;
  capitales?: boolean;
  espacement?: number;
};

export const PARTENAIRES: Partenaire[] = [
  { nom: "L'Odéon", police: "playfair", capitales: true, espacement: 2 },
  { nom: "Le Patio", police: "pacifico" },
  { nom: "Alma", police: "italiana", capitales: true, espacement: 8 },
  { nom: "Ciro Trattoria", police: "playfair", italique: true },
  { nom: "Ciro Pizzeria", police: "logo", capitales: true, espacement: 1 },
  { nom: "MÙ", police: "italiana", capitales: true, espacement: 12 },
  { nom: "Fresha", police: "sans", espacement: -1 },
  { nom: "Les Trois Verres", police: "italiana", capitales: true, espacement: 3 },
  { nom: "La Chaumière", police: "playfair", italique: true },
  { nom: "Le Boléro", police: "logo", capitales: true, espacement: 2 },
];
