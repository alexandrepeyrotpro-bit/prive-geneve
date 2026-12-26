import type { Langue } from "./i18n";
import { VENUES_EN } from "./venues-en";

/**
 * Lieux partenaires pressentis.
 *
 * ⚠️ CONTENU FICTIF : aucun de ces établissements n'a encore signé.
 * Les capacités, prix, quartiers, espaces et menus sont des exemples
 * à remplacer par les informations validées avec chaque lieu.
 * Les chiffres de MÙ, Alma et La Chaumière reprennent ceux
 * de la maquette Figma ; ceux des Trois Verres sont inventés.
 * Ciro Trattoria, Ciro Pizzeria, Le Boléro, Fresha, Silex, Café Cuba (retiré le 9 déc. à la demande d'Alexandre, voir l'historique git) et le Kiosque des Bastions
 * ont été ajoutés le 8 déc. 2026 (capacités des deux Ciro données par Alexandre le 9 déc.) (clients Akesso) : descriptions, capacités et cuisines inventées.
 * 9 déc. 2026 : Alma, Fresha et Les Trois Verres sont partenaires confirmés ; adresse, cuisine et
 * description viennent de leurs sites. Fresha : espaces et menus réels (fresha-restaurant.ch/evenements-prives).
 * Alma : menus et Cobá (20 pers.) d'après sa brochure événements (9 déc.) ; capacité de la grande salle à confirmer.
 * Boléro : plaquette « Carte des banquets 2026 » envoyée le 10 déc. 2026 (capacités globales, formules, horaires).
 * Fresha et Trois Verres : espaces, capacités, formules groupes et horaires envoyés par leur groupe (LBFM)
 * le 9 déc. 2026 (mail + plaquettes), donc affichés (capacitesValidees) et indexés.
 * Crêperie du Molard : capacités, menu groupe et 2 photos envoyés par le restaurant le 12 déc. 2026 (mail à contact@).
 * La Cantine des Commerçants : capacités, espaces, formules et horaires envoyés par le restaurant le 14 déc. 2026 (mail à contact@) ; photos de son site lacantine.ch.
 * Le 23 et Bloom (même équipe, Mathieu de Changy) : partenaires le 14 déc. 2026, textes d'après le23.ch, sa brochure événements et geneve.com ; photos de leurs sites (Bloom : geneve.com, son site était hors ligne) ; capacités inconnues.
 * Wynwood (bar à cocktails) : partenaire ajouté le 9 déc. ; adresse rue Dancet 17 (affiche de la soirée pull moche) ; capacités données par le lieu le 15 déc. 2026 (100 personnes à l'intérieur, assis ou debout, apéro dînatoire debout préféré, terrasse d'environ 60 personnes en été) ; menus inconnus.
 * Amarante (Jérôme Bergaud, Jardin botanique) : texte, capacités, formules et 6 photos envoyés par le restaurant le 21 déc. 2026 (mail à contact@).
 * La Maison d'Asie (Dinh Manh Uong) : capacités (15 + 45 places, privatisation ou coin séparé) envoyées par le lieu le 18 déc. 2026 (mail à contact@) ; texte, horaires et 5 photos d'après maison-d-asie.com.
 * Bâton-Rouge (Alexis Ghizzo) : offres, conditions et 3 photos envoyées par le lieu le 15 déc. 2026 (mail à contact@) ; adresse et ambiance d'après batonrouge.swiss ; capacité maximale inconnue (minimum 30 personnes).
 * Les photos sont des photos Akesso, sauf celles de MÙ et du Kiosque des Bastions
 * (champ photosAkesso: false, confirmé par Alexandre le 9 déc. 2026)
 * (dossiers Dropbox partagés par Alexandre les 3 et 4 déc. 2026).
 */
/** Capacités masquées sur le site tant qu'elles ne sont pas validées avec les lieux (Alexandre, 9 déc. 2026). */
export const AFFICHER_CAPACITES = false;

export type Espace = {
  nom: string;
  assis?: number;
  debout?: number;
  /** Capacité donnée sans distinction assis/debout. */
  personnes?: number;
};

export type Photo = { src: string; alt: string };

export const CUISINES = [
  { slug: "francaise", label: "Française", en: "French" },
  { slug: "gastronomique", label: "Gastronomique", en: "Fine dining" },
  { slug: "fusion", label: "Fusion", en: "Fusion" },
  { slug: "mediterraneenne", label: "Méditerranéenne", en: "Mediterranean" },
  { slug: "tapas-vins", label: "Tapas et vins", en: "Tapas and wine" },
  { slug: "italienne", label: "Italienne", en: "Italian" },
  { slug: "latino", label: "Latino", en: "Latin American" },
  { slug: "cafe-brunch", label: "Café et brunch", en: "Café and brunch" },
  { slug: "bar-cocktails", label: "Bar à cocktails", en: "Cocktail bar" },
  { slug: "asiatique", label: "Asiatique", en: "Asian" },
  { slug: "vegetarienne", label: "Végétarienne", en: "Vegetarian" },
] as const;

export type CuisineSlug = (typeof CUISINES)[number]["slug"];

export function libelleCuisine(slug: string, langue: Langue = "fr"): string | undefined {
  const c = CUISINES.find((x) => x.slug === slug);
  return c ? (langue === "en" ? c.en : c.label) : undefined;
}

export type Venue = {
  slug: string;
  nom: string;
  type: string;
  /** Type de cuisine (slug de CUISINES), utilisé par le filtre de la page Lieux. */
  cuisine: CuisineSlug;
  quartier: string;
  capaciteMax: number;
  /** Prix indicatif, masqué sur le site tant que les lieux ne l'ont pas confirmé (8 déc. 2026). */
  prixDes: number;
  accroche: string;
  description: string;
  espaces: Espace[];
  menus: { nom: string; prix: number; detail: string }[];
  occasions: string[];
  /** Teinte du visuel provisoire, en attendant les photos Akesso. */
  teinte: string;
  /** Photos Akesso (dans public/lieux/<slug>/). La première sert de couverture. */
  photos?: Photo[];
  /** Photo des cartes (accueil, /lieux) si elle diffère de la 1re de la galerie. */
  couverture?: Photo;
  fictif: boolean;
  /** Capacités confirmées par le lieu : affichées même si AFFICHER_CAPACITES est faux. */
  capacitesValidees?: boolean;
  /** Jours et horaires possibles pour une privatisation (donnés par le lieu). */
  horaires?: string;
  /** false si les photos ne viennent pas d'Akesso : pas de mention « Photo Akesso » (9 déc. 2026). */
  photosAkesso?: boolean;
  /** Prix donnés par le lieu : affichés sur la fiche (prixDes et prix des menus), à la demande d'Alexandre (14 déc. 2026). */
  prixValides?: boolean;
  /** Partenaire confirmé par Alexandre (infos publiques reprises de son site, le reste à valider). */
  partenaire?: boolean;
};

export const VENUES: Venue[] = [
  {
    slug: "mu",
    nom: "MÙ",
    type: "Restaurant",
    cuisine: "gastronomique",
    quartier: "Genève",
    capaciteMax: 60,
    prixDes: 95,
    accroche: "Une table de chef pour des dîners privés plus intimes.",
    description:
      "Une salle à taille humaine et une cuisine de saison. Idéal pour un dîner d'équipe ou un anniversaire en petit comité.",
    espaces: [{ nom: "Salle entière", assis: 45, debout: 60 }],
    menus: [
      { nom: "Menu dégustation", prix: 95, detail: "Cinq services, servi à toute la table" },
      { nom: "Cocktail dînatoire", prix: 70, detail: "Douze pièces par personne" },
    ],
    occasions: ["entreprise", "anniversaire"],
    teinte: "#d5c2a6",
    photos: [
      { src: "/lieux/mu/salle-tables.jpg", alt: "La salle de MÙ, tables dressées et fauteuils orange" },
      { src: "/lieux/mu/couverture.jpg", alt: "Grande tablée dressée aux chandelles chez MÙ" },
      { src: "/lieux/mu/plat.jpg", alt: "Pièce de bœuf dressée à l'assiette chez MÙ" },
      { src: "/lieux/mu/chef.jpg", alt: "Le chef de MÙ en cuisine" },
      { src: "/lieux/mu/entree.jpg", alt: "Saint-Jacques et fleurs comestibles chez MÙ" },
    ],
    photosAkesso: false,
    fictif: true,
  },
  {
    slug: "alma",
    nom: "Alma",
    type: "Restaurant",
    cuisine: "latino",
    quartier: "Eaux-Vives",
    capaciteMax: 80,
    prixDes: 85,
    accroche: "Cuisine péruvienne à partager, long bar à pisco et speakeasy secret.",
    description:
      "Rue Henri-Blanvalet, aux Eaux-Vives, le chef César Ortiz signe une cuisine péruvienne aux influences sud-américaines et japonaises : ceviches, tiraditos, lomo saltado, servis à partager au centre de la table. Un long bar dédié au pisco sour et aux spiritueux d'Amérique du Sud, une terrasse, et derrière une porte secrète Cobá, un speakeasy mezcal et tequila privatisable avec son barman. À l'Alma, il se passe toujours quelque chose.",
    espaces: [
      { nom: "Restaurant et bar", assis: 70, debout: 80 },
      { nom: "Cobá, speakeasy mezcal et tequila", assis: 20, debout: 20 },
    ],
    menus: [
      { nom: "Menu déjeuner", prix: 45, detail: "Empanadas, guacamole, ceviche clásico, lomo saltado, dessert, à partager" },
      { nom: "Cocktail dînatoire", prix: 65, detail: "Bols et pièces à picorer, servis sur plateaux ou en buffet" },
      { nom: "Menus groupe", prix: 65, detail: "Trois menus à partager, des ceviches au tiradito de hamachi" },
      { nom: "Menus tout compris", prix: 150, detail: "Cocktail signature, forfait vins, eaux et café inclus" },
    ],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    teinte: "#c9b394",
    photos: [
      { src: "/lieux/alma/salle.jpg", alt: "La salle d'Alma : bar éclairé, suspensions dorées et chaises en rotin" },
      { src: "/lieux/alma/couverture.jpg", alt: "Convives qui trinquent autour d'une table garnie chez Alma" },
      { src: "/lieux/alma/plat.jpg", alt: "Saint-Jacques en coquille partagées à table chez Alma" },
      { src: "/lieux/alma/convives.jpg", alt: "Amies qui rient à table chez Alma" },
      { src: "/lieux/alma/service.jpg", alt: "Un serveur présente les plats à une tablée chez Alma" },
      { src: "/lieux/alma/table.jpg", alt: "Table partagée vue du dessus, plats et cocktails chez Alma" },
    ],
    fictif: true,
    partenaire: true,
  },
  {
    slug: "la-chaumiere",
    nom: "La Chaumière",
    type: "Restaurant",
    cuisine: "gastronomique",
    quartier: "Troinex",
    capaciteMax: 150,
    prixDes: 90,
    accroche: "Un cadre de campagne pour les grandes réceptions.",
    description:
      "Le lieu des grandes occasions : jardin, plusieurs salles et une équipe habituée aux réceptions. Pour les repas d'entreprise, anniversaires et grandes fêtes.",
    espaces: [
      { nom: "Grande salle", assis: 120, debout: 150 },
      { nom: "Jardin (saison)", assis: 80, debout: 150 },
    ],
    menus: [
      { nom: "Menu réception", prix: 90, detail: "Apéritif, trois plats, dessert" },
      { nom: "Buffet de fête", prix: 110, detail: "Stations chaudes et froides, desserts" },
    ],
    occasions: ["entreprise", "anniversaire"],
    teinte: "#d9c9b2",
    photos: [
      { src: "/lieux/la-chaumiere/salle-tables.jpg", alt: "La salle lumineuse de La Chaumière, tables dressées face au jardin" },
      { src: "/lieux/la-chaumiere/couverture.jpg", alt: "Grande table dressée pour une réception privée à La Chaumière" },
      { src: "/lieux/la-chaumiere/salle.jpg", alt: "Banquettes orange et table dressée à La Chaumière" },
      { src: "/lieux/la-chaumiere/service.jpg", alt: "Verres de vin rouge et pièce de viande servie à table à La Chaumière" },
      { src: "/lieux/la-chaumiere/plat.jpg", alt: "Pièce de viande grillée tranchée sur planche à La Chaumière" },
      { src: "/lieux/la-chaumiere/assiette.jpg", alt: "Assiette gastronomique dressée à La Chaumière" },
    ],
    fictif: true,
  },
  {
    slug: "les-trois-verres",
    nom: "Les Trois Verres",
    type: "Restaurant",
    cuisine: "italienne",
    quartier: "Plainpalais",
    capaciteMax: 120,
    prixDes: 75,
    accroche: "Italien raffiné et cave de 240 vins, à deux pas du Victoria Hall.",
    description:
      "Rue Hornung, entre le quartier des banques et les théâtres, un bistrot italien chic doublé d'une œnothèque. Pierres apparentes, parquet, grandes baies vitrées et trois lustres en verre de Murano, dont une pièce unique de 2 000 ornements soufflés à la main. Le chef Daniele Piccinini signe une cuisine bistronomique de saison, la cave aligne plus de 240 vins d'Italie, de Suisse et de France. Déjeuner ou dîner assis, cocktail dînatoire avec ou sans piste de danse : l'équipe events vous accompagne jusqu'au dernier invité.",
    espaces: [
      { nom: "Salle principale", assis: 80, debout: 120 },
      { nom: "Bar" },
      { nom: "Terrasse ouverte toute l'année", personnes: 60 },
    ],
    menus: [
      { nom: "Cocktail", prix: 75, detail: "Dès 20 personnes : pièces froides et chaudes, salées et sucrées, sélection de boissons" },
      { nom: "Repas", prix: 75, detail: "Dès 16 personnes : menu 3, 4 ou 5 plats ou sur mesure, gâteau d'anniversaire et boissons" },
    ],
    occasions: ["entreprise", "anniversaire"],
    horaires: "Du lundi au mercredi de 8 h à minuit, le jeudi jusqu'à 1 h, le vendredi et le samedi jusqu'à 2 h",
    photos: [
      { src: "/lieux/les-trois-verres/salle.jpg", alt: "La salle des Trois Verres, lustre, murs en pierre et grande fresque au logo" },
      { src: "/lieux/les-trois-verres/table.jpg", alt: "Table dressée aux Trois Verres, plats et verres de vin" },
      { src: "/lieux/les-trois-verres/oeufs-truffe.jpg", alt: "Truffe râpée sur des œufs au plat aux Trois Verres" },
      { src: "/lieux/les-trois-verres/dessert.jpg", alt: "Moelleux au chocolat, crème et cerises aux Trois Verres" },
      { src: "/lieux/les-trois-verres/bar.jpg", alt: "Le bar et les lustres des Trois Verres" },
    ],
    teinte: "#d2bf9f",
    fictif: false,
    capacitesValidees: true,
    partenaire: true,
  },
  {
    slug: "ciro-trattoria",
    nom: "Ciro Trattoria",
    type: "Trattoria",
    cuisine: "italienne",
    quartier: "Genève",
    capaciteMax: 80,
    prixDes: 80,
    accroche: "Une trattoria pour les grandes tablées à l'italienne.",
    description:
      "Pâtes fraîches, antipasti à partager et ambiance familiale : un lieu pour les anniversaires et les repas d'entreprise.",
    espaces: [
      { nom: "Petite salle", assis: 25, debout: 30 },
      { nom: "Grande salle", assis: 35, debout: 50 },
    ],
    menus: [
      { nom: "Menu de la trattoria", prix: 80, detail: "Antipasti à partager, pâtes, dessert" },
    ],
    occasions: ["entreprise", "anniversaire"],
    teinte: "#d3bfa3",
    photos: [
      { src: "/lieux/ciro-trattoria/salle.jpg", alt: "La salle lumineuse de Ciro Trattoria, nappes blanches et chaises vert sauge" },
      { src: "/lieux/ciro-trattoria/salle-pierre.jpg", alt: "La salle en pierre de Ciro Trattoria, banquette en cuir" },
      { src: "/lieux/ciro-trattoria/ravioli.jpg", alt: "Raviolis aux champignons chez Ciro Trattoria" },
      { src: "/lieux/ciro-trattoria/paccheri.jpg", alt: "Paccheri au pesto servis à table chez Ciro Trattoria" },
      { src: "/lieux/ciro-trattoria/gnocchi.jpg", alt: "Gnocchi et parmesan chez Ciro Trattoria" },
    ],
    fictif: true,
  },
  {
    slug: "ciro-pizzeria",
    nom: "Ciro Pizzeria",
    type: "Pizzeria",
    cuisine: "italienne",
    quartier: "Genève",
    capaciteMax: 50,
    prixDes: 55,
    accroche: "Pizza napolitaine et soirée décontractée.",
    description:
      "Le four à bois au centre de la fête : idéal pour un anniversaire, un EVJF ou une soirée d'équipe sans chichis.",
    espaces: [
      { nom: "Salle entière", assis: 30, debout: 50 },
    ],
    menus: [
      { nom: "Soirée pizza", prix: 55, detail: "Antipasti, pizzas à volonté, dessert" },
    ],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    photos: [
      { src: "/lieux/ciro-pizzeria/salle.jpg", alt: "La salle de Ciro Pizzeria, carrelage vert et tables dressées" },
      { src: "/lieux/ciro-pizzeria/salle-2.jpg", alt: "Banquette et chaises vertes le long de la salle de Ciro Pizzeria" },
      { src: "/lieux/ciro-pizzeria/four.jpg", alt: "Le four à bois de Ciro Pizzeria" },
      { src: "/lieux/ciro-pizzeria/pizzas.jpg", alt: "Pizzas napolitaines sortant du four chez Ciro Pizzeria" },
      { src: "/lieux/ciro-pizzeria/pizzas-spritz.jpg", alt: "Pizzas, antipasti et spritz sur une table de Ciro Pizzeria" },
    ],
    teinte: "#cfb99c",
    fictif: true,
  },
  {
    slug: "le-bolero",
    nom: "Le Boléro",
    type: "Bistro",
    cuisine: "mediterraneenne",
    quartier: "Versoix",
    capaciteMax: 300,
    prixDes: 62,
    accroche: "Cuisine méditerranéenne, cocktails et tapas, à Versoix.",
    description:
      "Un bistro méditerranéen chaleureux à Versoix, à privatiser en partie ou en entier. Quatre ambiances : l'espace Musica et ses barriques de vin, l'espace Dolce Vita et ses tables hautes, la salle design Mangia bene et la terrasse Solaire plantée d'agrumes. Jusqu'à 90 personnes à table, 200 en cocktail dînatoire et 300 sur la terrasse. Cocktails, menus, buffets et ateliers culinaires (bar à huîtres, découpe de jambon ibérique, pâtes dans la meule de parmesan), ou formule sur mesure. Accès en train (CFF et Léman Express) et grand parking souterrain.",
    espaces: [
      { nom: "Restaurant entier", assis: 90, debout: 200 },
      { nom: "Espace Musica (barriques de vin)" },
      { nom: "Espace Dolce Vita (tables hautes)" },
      { nom: "Salle Mangia bene" },
      { nom: "Terrasse Solaire", personnes: 300 },
    ],
    menus: [
      { nom: "Cocktails dînatoires", prix: 38, detail: "10, 15 ou 20 pièces : bouchées méditerranéennes, produits de la mer, mini-desserts" },
      { nom: "Menus de fête", prix: 62, detail: "Riviera, Costa Azzurra ou Mare Nostrum, la signature du Boléro" },
      { nom: "Buffets", prix: 65, detail: "Antipasti, burrata, grillades, risotto, bar à huîtres, desserts maison" },
      { nom: "Afterworks", prix: 22, detail: "Planche de charcuterie et 3 à 12 pièces cocktail selon le chef" },
    ],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    horaires: "Du lundi au samedi, à midi (jusqu'à 16 h 30) ou le soir (jusqu'à 2 h). Le dimanche, uniquement en privatisation complète",
    photos: [
      { src: "/lieux/le-bolero/salle.jpg", alt: "La salle du Boléro, grandes tables hautes, suspensions et fleurs" },
      { src: "/lieux/le-bolero/calamars.jpg", alt: "Calamars frits, panisses et verre de blanc au Boléro" },
      { src: "/lieux/le-bolero/bruschetta.jpg", alt: "Planche de bruschettas tomate, burrata et pesto au Boléro" },
      { src: "/lieux/le-bolero/burger.jpg", alt: "Burger, frites et bière pression au Boléro" },
      { src: "/lieux/le-bolero/houmous.jpg", alt: "Houmous et chips de pain grillé au Boléro" },
    ],
    teinte: "#d6c4a8",
    fictif: false,
    capacitesValidees: true,
  },
  {
    slug: "creperie-du-molard",
    nom: "Crêperie du Molard",
    type: "Crêperie",
    cuisine: "francaise",
    quartier: "Molard",
    capaciteMax: 80,
    prixDes: 0,
    accroche: "Galettes de sarrasin et cidre breton, en plein centre de Genève.",
    description:
      "Rue Neuve-du-Molard 19, une crêperie bretonne lumineuse au cœur des Rues Basses : grandes vitrines, longue banquette en cuir, tables en bois et une terrasse dehors. Galettes 100 % sarrasin sans gluten, crêpes bretonnes au caramel au beurre salé maison, cidre breton et vins genevois. 40 places assises à l'intérieur et 40 en terrasse, pour un anniversaire, un repas d'équipe ou un EVJF qui change. Options végétariennes, véganes et halal.",
    espaces: [
      { nom: "Salle intérieure", assis: 40 },
      { nom: "Terrasse", assis: 40 },
    ],
    menus: [
      { nom: "Menu groupe (dès 20 personnes)", prix: 0, detail: "Une galette au sarrasin sans gluten, une crêpe bretonne sucrée et une boisson au choix : cidre breton, vin genevois, jus de pomme artisanal ou limonade" },
      { nom: "Moins de 20 personnes", prix: 0, detail: "Repas à la carte" },
    ],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    photos: [
      { src: "/lieux/creperie-du-molard/salle.jpg", alt: "La salle de la Crêperie du Molard, banquette en cuir, tables en bois et grandes vitrines" },
      { src: "/lieux/creperie-du-molard/galettes.jpg", alt: "Galettes de sarrasin au saumon et au pesto, bolées de cidre, à la Crêperie du Molard" },
    ],
    teinte: "#d8c3a0",
    photosAkesso: false,
    fictif: false,
    capacitesValidees: true,
    partenaire: true,
  },
  {
    slug: "fresha",
    nom: "Fresha",
    type: "Restaurant",
    cuisine: "italienne",
    quartier: "Plan-les-Ouates",
    capaciteMax: 550,
    prixDes: 55,
    accroche: "Restaurant, pizzeria, bar et coffee shop : six espaces à privatiser.",
    description:
      "Route de Saint-Julien, un grand lieu de vie lumineux qui réunit restaurant, pizzeria, bar, comptoir healthy et coffee shop, avec deux terrasses. 390 m² à l'intérieur, 350 m² dehors, jusqu'à 550 personnes. Les six espaces se privatisent ensemble ou séparément, dès 20 personnes : salon privé pour une réunion, terrasse pour un walking buffet, bar et coin lounge pour l'apéro, grande salle pour un dîner assis ou un cocktail avec piste de danse. Une équipe events s'occupe de tout, de la scénographie aux animations.",
    espaces: [
      { nom: "Salle du restaurant (130 m²)", assis: 120, debout: 250 },
      { nom: "Grande terrasse (260 m²)", assis: 130, debout: 240 },
      { nom: "Salon Fresha (88 m²)", assis: 60, debout: 80 },
      { nom: "Bar (90 m²)", debout: 70 },
      { nom: "Petite terrasse (89 m²)", assis: 40, debout: 70 },
      { nom: "Coffee shop (80 m²)", assis: 30, debout: 60 },
    ],
    menus: [
      { nom: "Cocktail", prix: 60, detail: "Dès 20 personnes : pièces salées et sucrées, mets à partager et boissons" },
      { nom: "Repas", prix: 60, detail: "Dès 15 personnes : menu 3, 4 ou 5 plats, ou sur mesure, avec boissons" },
    ],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    horaires: "Tous les jours de 8 h à minuit, horaires adaptables sur demande",
    photos: [
      { src: "/lieux/fresha/salle.jpg", alt: "La grande salle lumineuse de Fresha, tables dressées et baies vitrées" },
      { src: "/lieux/fresha/salle-2.jpg", alt: "La salle de Fresha, banquettes bleues et bonsaï devant les baies vitrées" },
      { src: "/lieux/fresha/salle-banquettes.jpg", alt: "Banquettes en velours bleu et mur végétal chez Fresha" },
      { src: "/lieux/fresha/banquettes.jpg", alt: "Coin banquettes, mur de pierre et mur végétal chez Fresha" },
      { src: "/lieux/fresha/tables.jpg", alt: "Longues tables dressées dans la salle de Fresha" },
    ],
    teinte: "#dccbb2",
    fictif: false,
    capacitesValidees: true,
    partenaire: true,
  },
  {
    slug: "silex",
    nom: "Silex",
    type: "Restaurant",
    cuisine: "gastronomique",
    quartier: "Genève",
    capaciteMax: 40,
    prixDes: 110,
    accroche: "Une table soignée pour les dîners qui comptent.",
    description:
      "Une salle intime pour les dîners d'affaires et les anniversaires en petit comité.",
    espaces: [
      { nom: "Salle entière", assis: 40, debout: 50 },
    ],
    menus: [
      { nom: "Menu dégustation", prix: 110, detail: "Cinq services, accords en option" },
    ],
    occasions: ["entreprise", "anniversaire"],
    photos: [
      { src: "/lieux/silex/salle.jpg", alt: "Banquette en velours orange et mur de bouteilles chez Silex" },
      { src: "/lieux/silex/viande-sauce.jpg", alt: "Pièce de bœuf tranchée nappée de sauce chez Silex" },
      { src: "/lieux/silex/chimichurri.jpg", alt: "Viande grillée et chimichurri sur planche chez Silex" },
      { src: "/lieux/silex/planche.jpg", alt: "Planche de viande, sauce et vin rouge chez Silex" },
      { src: "/lieux/silex/couteau.jpg", alt: "Couteau sur la planche gravée au nom de Silex" },
    ],
    teinte: "#c8b190",
    fictif: true,
  },
  {
    slug: "kiosque-des-bastions",
    nom: "Kiosque des Bastions",
    type: "Café",
    cuisine: "cafe-brunch",
    quartier: "Genève",
    capaciteMax: 80,
    prixDes: 50,
    accroche: "Un kiosque au cœur du parc des Bastions.",
    description:
      "Terrasse sous les arbres et salle vitrée : pour les brunchs, anniversaires et apéritifs d'entreprise.",
    espaces: [
      { nom: "Salle", assis: 50, debout: 70 },
      { nom: "Terrasse (saison)", assis: 60, debout: 120 },
    ],
    menus: [
      { nom: "Apéritif au parc", prix: 50, detail: "Planches, pièces salées, boissons" },
    ],
    occasions: ["entreprise", "anniversaire"],
    photos: [
      { src: "/lieux/kiosque-des-bastions/pavillon-v2.jpg", alt: "Le pavillon du Kiosque des Bastions et ses lustres, au cœur du parc" },
      { src: "/lieux/kiosque-des-bastions/tablee.jpg", alt: "Table de partage au Kiosque des Bastions, plats et verre de blanc" },
      { src: "/lieux/kiosque-des-bastions/betterave.jpg", alt: "Assiette de betteraves, agrumes et fenouil au Kiosque des Bastions" },
      { src: "/lieux/kiosque-des-bastions/carpaccio.jpg", alt: "Carpaccio de Saint-Jacques au Kiosque des Bastions" },
      { src: "/lieux/kiosque-des-bastions/salade.jpg", alt: "Salade d'épinards, radis et noisettes au Kiosque des Bastions" },
      { src: "/lieux/kiosque-des-bastions/parc.jpg", alt: "L'allée du parc des Bastions en automne" },
    ],
    teinte: "#d4c6ad",
    photosAkesso: false,
    fictif: true,
  },
  {
    slug: "wynwood",
    nom: "Wynwood",
    type: "Bar à cocktails",
    cuisine: "bar-cocktails",
    quartier: "Genève",
    // Capacités données par le lieu le 15 déc. 2026 ; prix inconnu.
    capaciteMax: 100,
    prixDes: 0,
    accroche: "Bar à cocktails, néons et salon privé.",
    description:
      "Rue Dancet 17, un bar à cocktails chaleureux : grande salle aux tables hautes, salle au mur de briques, salon privé autour d'une grande table en bois et un bar aux néons. Jusqu'à 100 personnes à l'intérieur, assises ou debout, avec une préférence pour l'apéro dînatoire debout. En été, la terrasse accueille une soixantaine de personnes. Cocktails maison et planches à partager.",
    espaces: [
      { nom: "Tout l'intérieur (grande salle, salle aux briques, bar)", assis: 100, debout: 100 },
      { nom: "Salon privé" },
      { nom: "Terrasse (en été)", personnes: 60 },
    ],
    menus: [],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    teinte: "#c9a77c",
    photos: [
      { src: "/lieux/wynwood/salle.jpg", alt: "La grande salle du Wynwood, tables hautes et tabourets en cuir" },
      { src: "/lieux/wynwood/salon-prive.jpg", alt: "Le salon privé du Wynwood, grande table en bois et vélo au mur" },
      { src: "/lieux/wynwood/salle-briques.jpg", alt: "La salle au mur de briques du Wynwood" },
      { src: "/lieux/wynwood/bar.jpg", alt: "Le bar du Wynwood, néons et bouteilles" },
      { src: "/lieux/wynwood/planche.jpg", alt: "Planche de charcuterie et cocktails au Wynwood" },
      { src: "/lieux/wynwood/cocktail.jpg", alt: "Cocktail maison aux fleurs et agrumes au Wynwood" },
    ],
    fictif: true,
    capacitesValidees: true,
    partenaire: true,
  },
  {
    slug: "la-cantine-des-commercants",
    nom: "La Cantine des Commerçants",
    type: "Bistrot",
    cuisine: "francaise",
    quartier: "Plainpalais",
    capaciteMax: 100,
    prixDes: 33,
    accroche: "Bistronomie basque et de saison, cité au Guide Michelin.",
    description:
      "Boulevard Carl-Vogt 29, Didier et Nathalie Taraud ont fait de La Cantine des Commerçants un bistrot à l'esprit basque : une cuisine bistronomique de saison, généreuse et raffinée, en circuits courts, citée au Guide Michelin depuis plusieurs années et sélectionnée dans le Guide des meilleurs restaurants de Suisse. Grandes vitrines, horloge géante, tables en bois et nappes basques rayées de rouge. Jusqu'à 100 couverts en salle et 40 en terrasse, assis ou debout, en privatisation complète ou partielle : repas d'affaires, repas d'entreprise, anniversaire ou fête de famille.",
    espaces: [
      { nom: "Salle de restaurant", assis: 100 },
      { nom: "Terrasse", assis: 40 },
    ],
    menus: [
      { nom: "Menus groupes", prix: 59, detail: "Jusqu'à 110 CHF selon la formule. Menu unique pour toute la table dès 10 personnes" },
      { nom: "Formule déjeuner", prix: 33, detail: "À midi, du mardi au samedi" },
      { nom: "Menus du soir", prix: 59, detail: "Cuisine bistronomique inspirée du Pays basque" },
    ],
    occasions: ["entreprise", "anniversaire"],
    horaires: "Du mardi au samedi, midi et soir. Le dimanche et le lundi, sur demande",
    photos: [
      { src: "/lieux/la-cantine-des-commercants/salle.jpg", alt: "Grande table dressée, verres rouges et fauteuils gris dans la salle de La Cantine des Commerçants" },
      { src: "/lieux/la-cantine-des-commercants/service.jpg", alt: "Service à table devant l'horloge géante de La Cantine des Commerçants" },
      { src: "/lieux/la-cantine-des-commercants/plats.jpg", alt: "Plats de saison à partager et vins rouges sur une table en bois à La Cantine des Commerçants" },
      { src: "/lieux/la-cantine-des-commercants/salle-vitrines.jpg", alt: "La salle lumineuse et ses grandes vitrines sur le boulevard Carl-Vogt" },
      { src: "/lieux/la-cantine-des-commercants/plat.jpg", alt: "Assiette bistronomique et bouquet de fleurs à La Cantine des Commerçants" },
      { src: "/lieux/la-cantine-des-commercants/tablee.jpg", alt: "Repas entre amis, assiettes colorées et nappe basque rayée de rouge" },
    ],
    teinte: "#cdb79a",
    photosAkesso: false,
    fictif: false,
    capacitesValidees: true,
    prixValides: true,
    partenaire: true,
  },
  {
    slug: "le-23",
    nom: "Le 23",
    type: "Bar à cocktails et restaurant",
    cuisine: "bar-cocktails",
    quartier: "Coulouvrenière",
    // Capacités inconnues : masquées, à demander au lieu (14 déc. 2026).
    capaciteMax: 0,
    prixDes: 0,
    accroche: "Bar à cocktails et cuisine maison, lumières tamisées au bord du Rhône.",
    description:
      "Rue de la Coulouvrenière 23, à deux pas du Rhône, Le 23 est un bar à cocktails et restaurant ouvert en 2015 par trois amis. Ambiance intimiste et festive, lumières tamisées, cocktails et vins choisis, cuisine maison de saison à partager ou à l'assiette. L'équipe organise apéritifs dînatoires, repas assis, dégustations, soirées d'entreprise, anniversaires et lancements de produit, avec un espace privatisable, et peut prêter photobooth, projecteur, sono et micro.",
    espaces: [{ nom: "Espace privatisable", assis: 0, debout: 0 }],
    menus: [
      { nom: "Apéritif dînatoire", prix: 0, detail: "Bouchées maison et cocktails, en musique" },
      { nom: "Repas assis", prix: 0, detail: "Entrée, plat et dessert, pour un dîner d'entreprise ou une fête" },
    ],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    photos: [
      { src: "/lieux/le-23/table.jpg", alt: "Dîner entre amis au 23, assiettes à partager, vins et bougies" },
      { src: "/lieux/le-23/apero.jpg", alt: "Apéro entre amis au 23, spritz sur une table haute" },
      { src: "/lieux/le-23/salle.jpg", alt: "Ampoules suspendues et grand miroir dans la salle du 23" },
      { src: "/lieux/le-23/cocktail.jpg", alt: "Cocktail rouge à la menthe sur fond noir au 23" },
      { src: "/lieux/le-23/cuisine.jpg", alt: "Dressage des entrées en cuisine au 23" },
    ],
    teinte: "#b98a5e",
    photosAkesso: false,
    fictif: true,
    partenaire: true,
  },
  {
    slug: "bloom",
    nom: "Bloom",
    type: "Café fleuriste et bar",
    cuisine: "cafe-brunch",
    quartier: "Plainpalais",
    // Capacités inconnues : masquées, à demander au lieu (14 déc. 2026).
    capaciteMax: 0,
    prixDes: 0,
    accroche: "Un café fleuriste où l'on prend l'apéro entouré de fleurs.",
    description:
      "Boulevard Georges-Favon 22, entre la plaine de Plainpalais et le quartier des banques, Bloom réunit une fleuriste, un café et un bar dans une belle arcade : comptoir en marbre, escalier, fleurs fraîches partout. Café d'exception et viennoiseries le matin, petite carte à midi, cocktails classiques pour des apéros fleuris en fin de journée. Même équipe que Le 23. Idéal pour un anniversaire, un apéro d'équipe ou un EVJF tout en fleurs.",
    espaces: [{ nom: "L'arcade (café, bar et fleuriste)", assis: 0, debout: 0 }],
    menus: [],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    photos: [
      { src: "/lieux/bloom/bar.jpg", alt: "Le comptoir en marbre, les tabourets et l'escalier de Bloom" },
      { src: "/lieux/bloom/apero.jpg", alt: "Spritz et vin blanc entre les fleurs chez Bloom" },
      { src: "/lieux/bloom/fleurs.jpg", alt: "Bouquets de fleurs fraîches sur une table chez Bloom" },
    ],
    teinte: "#e3c9c4",
    photosAkesso: false,
    fictif: true,
    partenaire: true,
  },
  {
    slug: "baton-rouge",
    nom: "Bâton-Rouge",
    type: "Bar à cocktails et club",
    cuisine: "bar-cocktails",
    quartier: "Plainpalais",
    // Offres et conditions envoyées par le lieu le 15 déc. 2026 (mail d'Alexis Ghizzo à contact@) ; capacité maximale inconnue.
    capaciteMax: 0,
    prixDes: 50,
    accroche: "Cocktails, sushis à l'italienne et club en sous-sol rien qu'à vous.",
    description:
      "Boulevard Georges-Favon 14, Bâton-Rouge est un bar à cocktails qui se transforme en bar dansant au fil de la soirée. Pour votre événement, le club en sous-sol vous est réservé de 18 h à minuit, dès 30 personnes et sans frais de location : cocktails signatures, Rollini (des sushis à l'italienne à la mortadelle et pistache ou au jambon truffé), focaccias artisanales et planches à partager, avec la musique de votre choix. À minuit, le club ouvre au public et vos invités peuvent prolonger la fête jusqu'à la fermeture, avec 20 % de réduction sur les boissons à la carte. Alternatives végétariennes et sans alcool dans toutes les formules. Idéal pour une soirée d'entreprise, un anniversaire ou un EVJF.",
    espaces: [{ nom: "Le club en sous-sol (bar, piste de danse et banquettes)" }],
    menus: [
      {
        nom: "Offre Classique",
        prix: 50,
        detail:
          "Un cocktail, une bière ou un verre de vin par personne, vin à partager, Rollini, arancinetti, focaccias et planches de fromages et charcuteries italiennes. 1 500 CHF pour 30 personnes",
      },
      {
        nom: "Offre Premium",
        prix: 100,
        detail:
          "Prosecco d'accueil, deux cocktails par personne, vin, une tournée de shots, Rollini, involtini, focaccias et cannoli siciliens, DJ privé. 3 000 CHF pour 30 personnes",
      },
      {
        nom: "Offre Signature",
        prix: 150,
        detail:
          "Champagne d'accueil, trois cocktails par personne, vin, softs à volonté, shots, plateaux de fromages et charcuteries, Rollini, focaccias, desserts italiens, DJ privé et équipe dédiée. 4 500 CHF pour 30 personnes",
      },
    ],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    horaires:
      "Tous les soirs de 18 h à minuit, dès 30 personnes. À minuit, le club ouvre au public et vos invités peuvent rester jusqu'à la fermeture",
    photos: [
      { src: "/lieux/baton-rouge/bar.jpg", alt: "Le bar du club en sous-sol de Bâton-Rouge, bouteilles éclairées et comptoir souligné de rouge" },
      { src: "/lieux/baton-rouge/club.jpg", alt: "La piste de danse de Bâton-Rouge et l'enseigne au néon rouge" },
      { src: "/lieux/baton-rouge/banquettes.jpg", alt: "Banquettes en velours rouge et tables sous les lumières violettes de Bâton-Rouge" },
    ],
    teinte: "#7a2a2a",
    photosAkesso: false,
    fictif: false,
    prixValides: true,
    partenaire: true,
  },
  {
    slug: "la-maison-d-asie",
    nom: "La Maison d'Asie",
    type: "Restaurant vietnamien",
    cuisine: "asiatique",
    quartier: "Servette",
    capaciteMax: 60,
    prixDes: 0,
    accroche: "Cuisine vietnamienne traditionnelle et faite maison depuis 2001.",
    description:
      "Au cœur du quartier de la Servette, à quelques minutes de la gare Cornavin, La Maison d'Asie fait voyager ses convives au Vietnam depuis 2001 : phở, bún, rouleaux d'été, nems et grillades, préparés avec des produits frais (restaurant labellisé Fait Maison). Banquettes vertes, lustres en verre et portraits vietnamiens aux murs, terrasse aux beaux jours. Une petite salle de 15 places côté bar et une grande salle de 45 places : selon la taille du groupe, le restaurant se privatise ou aménage un coin séparé. Idéal pour un repas d'équipe, un anniversaire ou une fête de famille.",
    espaces: [
      { nom: "Petite salle côté bar", assis: 15 },
      { nom: "Grande salle", assis: 45 },
    ],
    menus: [
      { nom: "La carte", prix: 0, detail: "Phở, bún, rouleaux, raviolis vapeur, grillades et plats sautés" },
    ],
    occasions: ["entreprise", "anniversaire"],
    horaires: "Tous les jours de 11 h 30 à 22 h 30",
    photos: [
      { src: "/lieux/la-maison-d-asie/salle.jpg", alt: "La salle de La Maison d'Asie, banquettes vertes, lustres en verre et portraits vietnamiens" },
      { src: "/lieux/la-maison-d-asie/plats.jpg", alt: "Phở, rouleaux, salades et plats vietnamiens servis sur une grande table" },
      { src: "/lieux/la-maison-d-asie/terrasse.jpg", alt: "La terrasse de La Maison d'Asie, parasols et bacs verts au soleil" },
      { src: "/lieux/la-maison-d-asie/salle-tableaux.jpg", alt: "Chaises vertes, orchidée et tableaux de femmes vietnamiennes à La Maison d'Asie" },
      { src: "/lieux/la-maison-d-asie/grillades.jpg", alt: "Trois assiettes de vermicelles, grillades, herbes fraîches et sauce nuoc-mâm" },
    ],
    teinte: "#2f6b4a",
    photosAkesso: false,
    fictif: false,
    capacitesValidees: true,
    partenaire: true,
  },
  {
    slug: "amarante",
    nom: "Amarante",
    type: "Restaurant végétarien",
    cuisine: "vegetarienne",
    quartier: "Jardin botanique",
    capaciteMax: 350,
    prixDes: 0,
    accroche: "Cuisine végétarienne de saison au cœur du Jardin botanique.",
    description:
      "Au cœur du Jardin botanique de Genève, à deux pas du quartier des Nations, Amarante accueille les groupes pour un apéritif d'équipe, un repas d'entreprise, un anniversaire ou un mariage. La cuisine est entièrement végétarienne, avec des menus qui suivent les saisons et les récoltes des producteurs de la région, et des options véganes sur demande. Côté verre : vins exclusivement genevois, bières de la région et sodas maison. La salle et les deux terrasses sont de plain-pied, et les terrasses sont équipées pour résister aux averses. En soirée, le restaurant se privatise avec musique et danse jusqu'à 2 h du matin, sous réserve de l'autorisation du Jardin.",
    espaces: [
      { nom: "La salle", assis: 50, debout: 80 },
      { nom: "Les terrasses", assis: 250, debout: 350 },
    ],
    menus: [
      { nom: "Apéritif", prix: 0, detail: "Dès 3 pièces par personne, en privatisation" },
      { nom: "Cocktail dînatoire", prix: 0, detail: "Dès 6 pièces par personne pour un repas complet, jusqu'à 14 pièces différentes, salées et sucrées, chaudes et froides" },
      { nom: "Repas assis", prix: 0, detail: "Menu sur mesure de 3 à 6 services, plats à partager, buffet ou préparations devant les convives" },
    ],
    occasions: ["entreprise", "anniversaire"],
    horaires: "En soirée, privatisation possible avec musique et danse jusqu'à 2 h du matin (sous réserve de l'autorisation du Jardin)",
    photos: [
      { src: "/lieux/amarante/terrasse-jour.jpg", alt: "La terrasse d'Amarante sous les parasols, au milieu des pelouses du Jardin botanique" },
      { src: "/lieux/amarante/salle.jpg", alt: "La salle d'Amarante, canapé vert, gravures d'oiseaux et bouquet d'herbes séchées" },
      { src: "/lieux/amarante/terrasse-soiree.jpg", alt: "Cocktail en soirée sur la terrasse illuminée d'Amarante" },
      { src: "/lieux/amarante/jardin.jpg", alt: "Transats et parasols au bord du potager, vue sur le Jardin botanique" },
      { src: "/lieux/amarante/assiette.jpg", alt: "Assiette végétarienne de saison, chou-fleur rôti et fleurs comestibles" },
      { src: "/lieux/amarante/dessert.jpg", alt: "Gâteau au chocolat et noisettes, fruits rouges et crème chez Amarante" },
    ],
    teinte: "#4f6b3a",
    photosAkesso: false,
    fictif: false,
    capacitesValidees: true,
    partenaire: true,
  },
];

/**
 * Lieux qui ont une salle privée (un espace séparé à réserver pour son groupe), pour le filtre
 * « Salle privée » de la page Lieux et du formulaire de demande (14 déc. 2026).
 * Ne mettre ici que les lieux sûrs : Alma (Cobá, speakeasy privatisable), Fresha (Salon Fresha, 88 m²),
 * Wynwood (salon privé), Bâton-Rouge (club en sous-sol réservé de 18 h à minuit). À confirmer avec les lieux : Le Boléro (salle Mangia bene),
 * Ciro Trattoria (petite salle) et La Chaumière (plusieurs salles), dont les espaces ne sont pas validés.
 */
export const SALLES_PRIVEES = ["alma", "fresha", "wynwood", "baton-rouge"];

export function aSallePrivee(v: { slug: string }) {
  return SALLES_PRIVEES.includes(v.slug);
}

/**
 * Localisation des lieux, pour le filtre « Centre-ville / Excentré » (15 déc. 2026), d'après leur adresse :
 * centre-ville = quartiers centraux de la Ville de Genève (Pâquis, Cité, Molard, Bastions, Plainpalais,
 * Jonction, Coulouvrenière, Eaux-Vives) ; excentré = autres communes (Troinex, Versoix, Plan-les-Ouates).
 * Silex n'est pas classé (adresse à confirmer) : il n'apparaît dans aucun des deux filtres.
 */
export const ZONE_LIEU: Record<string, "centre-ville" | "excentre"> = {
  mu: "centre-ville", // rue de la Confédération 8
  alma: "centre-ville", // rue Henri-Blanvalet, Eaux-Vives
  "les-trois-verres": "centre-ville", // rue Hornung
  "ciro-trattoria": "centre-ville", // rue de Berne 61, Pâquis
  "ciro-pizzeria": "centre-ville", // chemin du 23-Août 7, Jonction
  "creperie-du-molard": "centre-ville", // rue Neuve-du-Molard 19
  "kiosque-des-bastions": "centre-ville", // parc des Bastions
  wynwood: "centre-ville", // rue Dancet 17
  "la-cantine-des-commercants": "centre-ville", // boulevard Carl-Vogt 29
  "le-23": "centre-ville", // rue de la Coulouvrenière 23
  bloom: "centre-ville", // boulevard Georges-Favon 22
  "baton-rouge": "centre-ville", // boulevard Georges-Favon 14
  "la-maison-d-asie": "centre-ville", // rue de la Servette 20
  "la-chaumiere": "excentre", // Troinex
  amarante: "excentre", // chemin de l'Impératrice 1, Pregny-Chambésy
  "le-bolero": "excentre", // Versoix
  fresha: "excentre", // route de Saint-Julien, Plan-les-Ouates
};

export function zoneDe(v: { slug: string }) {
  return ZONE_LIEU[v.slug];
}

/** Les cinq lieux de la section « Lieux à la une » de l'accueil. */
export const VENUES_A_LA_UNE = ["silex", "les-trois-verres", "ciro-trattoria", "alma", "la-chaumiere"]
  .map((slug) => VENUES.find((v) => v.slug === slug))
  .filter((v): v is Venue => Boolean(v));

/** Lieux pour la page Lieux : ceux « à la une » d'abord (dans leur ordre), puis les autres. */
export function lieuxALaUneDabord(lieux: Venue[]): Venue[] {
  const rang = (v: Venue) => {
    const i = VENUES_A_LA_UNE.indexOf(v);
    return i === -1 ? VENUES_A_LA_UNE.length : i;
  };
  return [...lieux].sort((a, b) => rang(a) - rang(b));
}

export function estALaUne(v: Venue) {
  return VENUES_A_LA_UNE.includes(v);
}

export function getVenue(slug: string): Venue | undefined {
  return VENUES.find((v) => v.slug === slug);
}

/** Fiche dans la langue de la page : en anglais, les textes viennent de venues-en.ts. */
export function localiser(v: Venue, langue: Langue): Venue {
  const en = langue === "en" ? VENUES_EN[v.slug] : undefined;
  if (!en) return v;
  return {
    ...v,
    type: en.type,
    accroche: en.accroche,
    description: en.description,
    horaires: en.horaires ?? v.horaires,
    espaces: v.espaces.map((e, i) => ({ ...e, nom: en.espaces[i] ?? e.nom })),
    menus: v.menus.map((m, i) => ({ ...m, nom: en.menus[i]?.nom ?? m.nom, detail: en.menus[i]?.detail ?? m.detail })),
    photos: v.photos?.map((p, i) => ({ ...p, alt: en.photos[i] ?? p.alt })),
    couverture: v.couverture && { ...v.couverture, alt: en.couverture ?? v.couverture.alt },
  };
}
