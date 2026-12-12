import type { Langue } from "./i18n";
import { VENUES_EN } from "./venues-en";

/**
 * Lieux partenaires pressentis.
 *
 * ⚠️ CONTENU FICTIF : aucun de ces établissements n'a encore signé.
 * Les capacités, prix, quartiers, espaces et menus sont des exemples
 * à remplacer par les informations validées avec chaque lieu.
 * Les chiffres de L'Odéon, MÙ, Alma et La Chaumière reprennent ceux
 * de la maquette Figma ; ceux du Patio et des Trois Verres sont inventés.
 * Ciro Trattoria, Ciro Pizzeria, Le Boléro, Fresha, Silex, Café Cuba (retiré le 9 déc. à la demande d'Alexandre, voir l'historique git) et le Kiosque des Bastions
 * ont été ajoutés le 8 déc. 2026 (capacités des deux Ciro données par Alexandre le 9 déc.) (clients Akesso) : descriptions, capacités et cuisines inventées.
 * 9 déc. 2026 : Alma, Fresha et Les Trois Verres sont partenaires confirmés ; adresse, cuisine et
 * description viennent de leurs sites. Fresha : espaces et menus réels (fresha-restaurant.ch/evenements-prives).
 * Alma : menus et Cobá (20 pers.) d'après sa brochure événements (9 déc.) ; capacité de la grande salle à confirmer.
 * Boléro : plaquette « Carte des banquets 2026 » envoyée le 10 déc. 2026 (capacités globales, formules, horaires).
 * Fresha et Trois Verres : espaces, capacités, formules groupes et horaires envoyés par leur groupe (LBFM)
 * le 9 déc. 2026 (mail + plaquettes), donc affichés (capacitesValidees) et indexés.
 * Crêperie du Molard : capacités, menu groupe et 2 photos envoyés par le restaurant le 12 déc. 2026 (mail à contact@).
 * Wynwood (bar à cocktails) : partenaire ajouté le 9 déc. ; espaces d'après les photos, capacités et menus inconnus ; adresse rue Dancet 17 (affiche de la soirée pull moche).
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
  /** Partenaire confirmé par Alexandre (infos publiques reprises de son site, le reste à valider). */
  partenaire?: boolean;
};

export const VENUES: Venue[] = [
  {
    slug: "l-odeon",
    nom: "L'Odéon",
    type: "Brasserie",
    cuisine: "francaise",
    quartier: "Plainpalais",
    capaciteMax: 120,
    prixDes: 75,
    accroche: "Une grande brasserie à privatiser en entier ou par salle.",
    description:
      "Banquettes, miroirs et grandes tablées : une brasserie qui se prête aux anniversaires comme aux repas d'entreprise. Privatisation totale le soir, ou d'une salle à l'étage pour les groupes plus petits.",
    espaces: [
      { nom: "Salle principale", assis: 90, debout: 120 },
      { nom: "Salon à l'étage", assis: 30, debout: 40 },
    ],
    menus: [
      { nom: "Menu brasserie", prix: 75, detail: "Entrée, plat, dessert, apéritif inclus" },
      { nom: "Menu prestige", prix: 110, detail: "Quatre plats, accord mets et vins" },
    ],
    occasions: ["entreprise", "anniversaire"],
    teinte: "#cdb89a",
    couverture: { src: "/lieux/l-odeon/salle.jpg", alt: "La salle de L'Odéon dressée, mur de pierre et affiches anciennes" },
    photos: [
      { src: "/lieux/l-odeon/tablee.jpg", alt: "Convives autour d'une grande table à L'Odéon, vin et entrées à partager" },
      { src: "/lieux/l-odeon/raviolis.jpg", alt: "Raviolis en bouillon, ciboulette fraîche, à L'Odéon" },
      { src: "/lieux/l-odeon/pate-en-croute.jpg", alt: "Pâté en croûte maison et pickles à L'Odéon" },
      { src: "/lieux/l-odeon/asperges.jpg", alt: "Asperges vertes et pousses sur ardoise à L'Odéon" },
      { src: "/lieux/l-odeon/tablee-2.jpg", alt: "Repas partagé entre amis à L'Odéon, verres de vin blanc" },
    ],
    fictif: true,
  },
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
      { src: "/lieux/mu/salle.jpg", alt: "La salle de MÙ, orchidées et fauteuils orange" },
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
    slug: "le-patio",
    nom: "Le Patio",
    type: "Restaurant",
    cuisine: "mediterraneenne",
    quartier: "Genève",
    capaciteMax: 70,
    prixDes: 80,
    accroche: "Pierre apparente, lustres de verre et bar à cocktails.",
    description:
      "Murs de pierre, lustres de verre, fauteuils vert sapin et un grand bar à cocktails : le restaurant se privatise en entier pour les grandes soirées.",
    espaces: [{ nom: "Le restaurant", assis: 40, debout: 70 }],
    menus: [
      { nom: "Apéritif dînatoire", prix: 80, detail: "Pièces salées et sucrées, deux boissons" },
    ],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    teinte: "#cbb698",
    photos: [
      { src: "/lieux/le-patio/salle-2.jpg", alt: "Le bar et la salle du Patio, fauteuils verts et suspensions" },
      { src: "/lieux/le-patio/salle.jpg", alt: "La salle du Patio dressée, murs de pierre et lustre en verre" },
      { src: "/lieux/le-patio/plat-1.jpg", alt: "Sauce versée à table sur une volaille rôtie au Patio" },
      { src: "/lieux/le-patio/plat-2.jpg", alt: "Écrevisses et légumes nappés de sauce au Patio" },
      { src: "/lieux/le-patio/plat-3.jpg", alt: "Assiette à la truffe et émulsion au Patio" },
    ],
    fictif: true,
  },
  {
    // Client à part entière depuis le 9 déc. 2026 (Alexandre), séparé de la fiche du Patio.
    slug: "le-patio-private",
    nom: "Le Patio Private",
    type: "Salon privé",
    cuisine: "mediterraneenne",
    quartier: "Genève",
    capaciteMax: 30,
    prixDes: 80,
    accroche: "Salon bleu nuit, cave à vin et cheminée, rien que pour vous.",
    description:
      "Le salon privé du Patio : fauteuils en velours bleu nuit, cave à vin vitrée et cheminée. Idéal pour les tablées intimes, dîners d'affaires et anniversaires en petit comité.",
    espaces: [{ nom: "Le Private", assis: 20, debout: 30 }],
    menus: [],
    occasions: ["entreprise", "anniversaire", "evjf-evg"],
    teinte: "#9fa7b8",
    photos: [
      { src: "/lieux/le-patio/private-1.jpg", alt: "Le Patio Private : tablée dressée, fauteuils bleu nuit et fleurs blanches" },
      { src: "/lieux/le-patio/private-2.jpg", alt: "Le Patio Private : table ronde et vaisselle bleue" },
      { src: "/lieux/le-patio/private-3.jpg", alt: "Le salon du Patio Private, cheminée, bougies et fauteuil en velours" },
      { src: "/lieux/le-patio/private-4.jpg", alt: "Le salon du Patio Private et sa cave à vin vitrée" },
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
      { src: "/lieux/le-bolero/salle-2.jpg", alt: "Tables hautes devant les baies vitrées du Boléro" },
      { src: "/lieux/le-bolero/calamars.jpg", alt: "Calamars frits, panisses et verre de blanc au Boléro" },
      { src: "/lieux/le-bolero/bruschetta.jpg", alt: "Planche de bruschettas tomate, burrata et pesto au Boléro" },
      { src: "/lieux/le-bolero/houmous.jpg", alt: "Houmous et chips de pain grillé au Boléro" },
      { src: "/lieux/le-bolero/burger.jpg", alt: "Burger, frites et bière pression au Boléro" },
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
      { src: "/lieux/silex/table.jpg", alt: "Table dressée devant la banquette orange de Silex" },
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
    // Capacités et prix inconnus : masqués sur le site, à demander au lieu (9 déc. 2026).
    capaciteMax: 0,
    prixDes: 0,
    accroche: "Bar à cocktails, néons et salon privé.",
    description:
      "Rue Dancet 17, un bar à cocktails chaleureux : grande salle aux tables hautes, salle au mur de briques, salon privé autour d'une grande table en bois et un bar aux néons. Cocktails maison et planches à partager.",
    espaces: [
      { nom: "Grande salle (tables hautes)", assis: 0, debout: 0 },
      { nom: "Salle aux briques", assis: 0, debout: 0 },
      { nom: "Salon privé", assis: 0, debout: 0 },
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
    partenaire: true,
  },
];

/** Les cinq lieux de la section « Lieux à la une » de l'accueil. */
export const VENUES_A_LA_UNE = ["silex", "l-odeon", "ciro-trattoria", "alma", "la-chaumiere"]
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
