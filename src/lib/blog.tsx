import Link from "next/link";
import type { ReactNode } from "react";
import { ARTICLES_EN, EVENEMENTS_EN } from "./blog-en";
import { GUIDES, GUIDES_EN } from "./blog-guides";
import { locale, type Langue } from "./i18n";

/**
 * Blog et agenda (ajoutés le 9 déc. 2026 à la demande d'Alexandre).
 * Infos et visuels tirés des publications préparées par Akesso pour chaque lieu (monday.com).
 * Pas de prix affichés sur le site, y compris pour les soirées.
 */

export type Image = { src: string; alt: string };

export type Article = {
  slug: string;
  titre: string;
  /** Date de publication, AAAA-MM-JJ. */
  date: string;
  /** Date de la dernière mise à jour du contenu, AAAA-MM-JJ (affichée et donnée à Google). */
  miseAJour?: string;
  resume: string;
  /** Lieu concerné (slug de src/lib/venues.ts), vide si l'adresse n'est pas sur le site. */
  lieu: string;
  /** Nom affiché quand l'adresse n'a pas de fiche (ex. un traiteur). */
  nomLieu?: string;
  /** Photo paysage pour les cartes et le haut de l'article. */
  couverture: Image;
  /** Visuels de la publication (affiches, stories), montrés en grille dans leur format. */
  visuels?: Image[];
  contenu: ReactNode;
  /** Questions fréquentes affichées en fin d'article (et en JSON-LD FAQPage). */
  faq?: { q: string; r: string }[];
  /** Page d'occasion (slug de PAGES_OCCASIONS) vers laquelle renvoie l'encadré final, pour les guides sans lieu unique. */
  occasion?: string;
};

export type Evenement = {
  titre: string;
  lieu: string;
  /** Dates AAAA-MM-JJ. */
  dates: string[];
  horaire: string;
  resume: string;
  article: string;
  visuel: Image;
};

const lien = "font-semibold text-brun underline decoration-or decoration-2 underline-offset-4 hover:text-or";

export const ARTICLES: Article[] = [
  ...GUIDES,
  {
    slug: "repas-fin-annee-geneve-4-lieux",
    titre: "Repas de fin d'année : 4 lieux à privatiser à Genève",
    date: "2026-12-13",
    resume:
      "Grande salle, cave à vins, terrasse d'agrumes ou galettes bretonnes : 4 lieux à Genève et autour pour le repas d'équipe ou la fête de fin d'année.",
    lieu: "",
    nomLieu: "Tchintchin",
    occasion: "repas-entreprise",
    couverture: { src: "/lieux/les-trois-verres/salle.jpg", alt: "La salle des Trois Verres, lustre, murs en pierre et grande fresque" },
    visuels: [
      { src: "/lieux/fresha/tables.jpg", alt: "Longues tables dressées dans la salle de Fresha" },
      { src: "/lieux/le-bolero/salle.jpg", alt: "La salle du Boléro, grandes tables hautes, suspensions et fleurs" },
      { src: "/lieux/creperie-du-molard/salle.jpg", alt: "La salle de la Crêperie du Molard, banquette en cuir et grandes vitrines" },
    ],
    contenu: (
      <>
        <p>
          Décembre arrive, et avec lui la question qui fâche : « Qui s&apos;occupe du repas de fin
          d&apos;année ? ». Si c&apos;est vous, bonne nouvelle : voici quatre lieux de notre sélection qui
          se privatisent pour un repas d&apos;équipe, un cocktail ou une vraie soirée. Leurs infos ont été
          validées avec chaque établissement.
        </p>
        <h2>Fresha, pour les grandes équipes (Plan-les-Ouates)</h2>
        <p>
          Restaurant, pizzeria, bar, coffee shop et deux terrasses sous le même toit :{" "}
          <Link href="/lieux/fresha" className={lien}>Fresha</Link> se privatise par espace ou en entier,
          dès 20 personnes. Salon privé pour une réunion avant le dîner, grande salle pour un repas assis
          ou un cocktail avec piste de danse, et une équipe events qui gère la scénographie.
        </p>
        <h2>Les Trois Verres, pour les amateurs de vin (Plainpalais)</h2>
        <p>
          Un bistrot italien chic à deux pas du Victoria Hall, des lustres en verre de Murano et une cave de
          plus de 240 vins. <Link href="/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link>{" "}
          proposent déjeuner ou dîner assis dès 16 personnes, ou cocktail dînatoire avec ou sans piste de
          danse. Le vendredi et le samedi, on peut rester jusqu&apos;à 2 h.
        </p>
        <h2>Le Boléro, pour une soirée qui dure (Versoix)</h2>
        <p>
          Quatre ambiances, dont une terrasse plantée d&apos;agrumes, et des animations qui font parler :
          bar à huîtres, découpe de jambon ibérique, pâtes dans la meule de parmesan.{" "}
          <Link href="/lieux/le-bolero" className={lien}>Le Boléro</Link> propose cocktails dînatoires,
          menus de fête, buffets et afterworks. Accès en train et grand parking souterrain : personne
          n&apos;a d&apos;excuse pour partir tôt.
        </p>
        <h2>Crêperie du Molard, pour changer du traditionnel (centre-ville)</h2>
        <p>
          En plein cœur des Rues Basses, la{" "}
          <Link href="/lieux/creperie-du-molard" className={lien}>Crêperie du Molard</Link> sert des
          galettes 100 % sarrasin sans gluten et du cidre breton. Menu groupe dès 20 personnes (galette,
          crêpe et boisson), options végétariennes, véganes et halal. Idéal pour une équipe qui ne mange pas
          tout à fait la même chose.
        </p>
        <h2>Nos conseils pour réserver en décembre</h2>
        <ul>
          <li>Faites votre demande au plus vite : décembre est le mois le plus chargé de l&apos;année.</li>
          <li>Donnez plusieurs dates possibles, un midi en semaine est souvent plus facile qu&apos;un vendredi soir.</li>
          <li>Indiquez un budget par personne et les régimes particuliers dès le départ.</li>
          <li>Pas de place en décembre ? Le repas de début d&apos;année en janvier a aussi ses fans.</li>
        </ul>
        <p>
          Un seul formulaire suffit : décrivez votre événement sur notre page{" "}
          <Link href="/occasions/repas-entreprise" className={lien}>repas d&apos;entreprise</Link>, les
          lieux disponibles vous répondent avec une offre.
        </p>
      </>
    ),
  },
  {
    slug: "fouad-traiteur-fetes",
    titre: "Fouad cuisine, vous prenez les compliments",
    date: "2026-12-09",
    resume:
      "Un dîner de fêtes à la maison ou au bureau, sans passer la soirée en cuisine ? Le buffet libanais de Fouad Traiteur s'invite à table. Promis, on ne dira rien.",
    lieu: "",
    nomLieu: "Fouad Traiteur",
    couverture: { src: "/blog/fouad-traiteur/buffet-traiteur.jpg", alt: "Le buffet de Fouad Traiteur : manakish et fatayers tout juste sortis du four" },
    visuels: [
      { src: "/blog/fouad-traiteur/assiette-mezze.jpg", alt: "Assiette de Fouad Traiteur : houmous, moutabal, falafels, fatayers et taboulé" },
      { src: "/blog/fouad-traiteur/falafels.jpg", alt: "Un plateau de falafels dorés" },
      { src: "/blog/fouad-traiteur/fatayers.jpg", alt: "Fatayers tout chauds sur la planche" },
      { src: "/blog/fouad-traiteur/feuilles-de-vigne.jpg", alt: "Feuilles de vigne farcies" },
      { src: "/blog/fouad-traiteur/taboule.jpg", alt: "Taboulé au persil frais" },
      { src: "/blog/fouad-traiteur/chawarma.jpg", alt: "Assiette de chawarma, houmous et crudités" },
      { src: "/blog/fouad-traiteur/compliments.jpg", alt: "On cuisine, vous prenez les compliments. Promis, on ne dira rien" },
      { src: "/blog/fouad-traiteur/mezze.jpg", alt: "Kebbés, falafels, fatayers et baklavas de Fouad Traiteur" },
      { src: "/blog/fouad-traiteur/fetes.jpg", alt: "Fêtes de fin d'année, pensez au service traiteur de Fouad" },
    ],
    contenu: (
      <>
        <p>
          Vous recevez quinze personnes le 23 et votre seule recette fiable, ce sont les pâtes au beurre ?
          Respirez. Fouad Traiteur prépare un buffet libanais complet, vous n&apos;avez plus qu&apos;à
          dresser la table et à accepter les compliments. On ne dira à personne que ce n&apos;est pas
          vous qui avez confectionné les falafels.
        </p>
        <h2>Ce qui arrive sur la table</h2>
        <ul>
          <li>Houmous, moutabal et taboulé, les incontournables</li>
          <li>Falafels croustillants et kebbés</li>
          <li>Chawarma et grillades</li>
          <li>Fatayers tout chauds et feuilles de vigne farcies</li>
          <li>Baklavas pour finir en douceur</li>
        </ul>
        <h2>Parfait pour les fêtes</h2>
        <p>
          Repas de fin d&apos;année avec l&apos;équipe, réveillon entre amis, apéro de Noël qui
          s&apos;éternise : un buffet à partager met tout le monde d&apos;accord, et personne ne reste
          coincé en cuisine. Le meilleur cadeau à vous faire cette année.
        </p>
        <h2>Infos pratiques</h2>
        <p>
          Fouad Traiteur, chemin Bizot 4, 1208 Genève. Commandes au 022 346 36 60.
        </p>
        <p>
          Et si vous préférez faire la fête ailleurs que dans votre salon,{" "}
          <Link href="/lieux" className={lien}>trouvez un lieu à privatiser</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "wynwood-soiree-pull-moche",
    titre: "Votre pull de Noël est affreux ? Le Wynwood vous attend",
    date: "2026-12-09",
    resume:
      "Samedi 26 décembre, de 16 h à 2 h, le Wynwood organise sa soirée pull moche. Ramenez votre pire pull de Noël, le bar s'occupe du shot.",
    lieu: "wynwood",
    couverture: { src: "/lieux/wynwood/bar.jpg", alt: "Le bar du Wynwood, néons et bouteilles" },
    visuels: [
      { src: "/blog/wynwood-pull-moche/affiche.jpg", alt: "Affiche Soirée pull moche au Wynwood, samedi 26 décembre 2026 de 16 h à 2 h, rue Dancet 17" },
      { src: "/lieux/wynwood/cocktail.jpg", alt: "Cocktail maison aux fleurs et agrumes au Wynwood" },
    ],
    contenu: (
      <>
        <p>
          Le pull qui gratte, celui avec le renne qui clignote, celui que tata vous a tricoté en 2009 :
          c&apos;est son grand soir. Le samedi 26 décembre, le{" "}
          <Link href="/lieux/wynwood" className={lien}>Wynwood</Link> organise sa soirée pull moche.
          Le principe est simple : plus votre pull est affreux, plus vous êtes le bienvenu.
        </p>
        <h2>Le deal</h2>
        <p>
          Ramenez votre pire pull de Noël, le Wynwood s&apos;occupe du shot. Le reste de la soirée, ce
          sont les cocktails maison du bar, de 16 h jusqu&apos;à 2 h du matin. Pile ce qu&apos;il faut
          pour digérer la bûche du 25.
        </p>
        <h2>Infos pratiques</h2>
        <p>
          Samedi 26 décembre, de 16 h à 2 h. Wynwood, rue Dancet 17, 1201 Genève. Réservation
          recommandée.
        </p>
        <p>
          Et si vous voulez le bar pour vous tout seuls, le{" "}
          <Link href="/lieux/wynwood" className={lien}>salon privé du Wynwood</Link> se privatise.
        </p>
      </>
    ),
  },
  {
    slug: "odeon-menu-de-noel",
    titre: "L'Odéon se met sur son 31… le 18 décembre",
    date: "2026-12-09",
    resume:
      "Le 18 décembre à 19 h 30, la brasserie du boulevard de Saint-Georges sert son menu de Noël : tarama, plateau de fruits de mer, volaille façon Rossini et omelette norvégienne.",
    lieu: "l-odeon",
    couverture: { src: "/lieux/l-odeon/salle.jpg", alt: "La salle de L'Odéon dressée, mur de pierre et affiches anciennes" },
    visuels: [
      { src: "/lieux/l-odeon/tablee.jpg", alt: "Convives autour d'une grande table à L'Odéon, vin et entrées à partager" },
      { src: "/lieux/l-odeon/tablee-2.jpg", alt: "Repas partagé entre amis à L'Odéon, verres de vin blanc" },
    ],
    contenu: (
      <>
        <p>
          Les fêtes approchent et <Link href="/lieux/l-odeon" className={lien}>L&apos;Odéon</Link> vous
          garde une place à table. Le 18 décembre à 19 h 30, la brasserie genevoise (depuis 1903, tout de
          même) se met en fête autour d&apos;un menu de fin d&apos;année. Nappes blanches, verres qui
          tintent, et ce petit air de réveillon avant l&apos;heure.
        </p>
        <h2>Le menu de Noël</h2>
        <ul>
          <li>Tarama aux œufs de truite</li>
          <li>Plateau de fruits de mer : huîtres, crevettes, carpaccio de Saint-Jacques, sashimi de daurade et condiments</li>
          <li>Volaille de Miéral comme un Rossini, pommes dauphine à la truffe</li>
          <li>Omelette norvégienne</li>
        </ul>
        <h2>Infos pratiques</h2>
        <p>
          Le 18 décembre à 19 h 30, uniquement sur réservation. Brasserie l&apos;Odéon, boulevard de
          Saint-Georges 60, 1205 Genève. Réservation au 022 328 55 98.
        </p>
        <p>
          Plutôt envie de la brasserie rien que pour votre équipe ou vos proches ?{" "}
          <Link href="/lieux/l-odeon" className={lien}>L&apos;Odéon se privatise</Link> aussi.
        </p>
      </>
    ),
  },
  {
    slug: "patio-soiree-de-noel",
    titre: "Le Patio fête Noël en grand (et avec de grands vins)",
    date: "2026-12-09",
    resume:
      "Jeudi 17 décembre dès 19 h, Le Patio Rive Gauche sort le grand jeu : menu de Noël en sept temps, DJ Dolce Vita et votre plus belle bouteille à partager.",
    lieu: "le-patio",
    couverture: { src: "/lieux/le-patio/salle.jpg", alt: "La salle du Patio dressée, murs de pierre et lustre en verre" },
    visuels: [
      { src: "/blog/patio-noel/annonce.jpg", alt: "Affiche : Soirée de Noël du Patio et grands vins, jeudi 17 décembre dès 19 h" },
      { src: "/blog/patio-noel/bouteille.jpg", alt: "Affiche : apportez votre plus belle bouteille à partager" },
      { src: "/blog/patio-noel/c-est-ce-soir.jpg", alt: "Affiche : c'est ce soir, soirée de Noël du Patio, DJ Dolce Vita, 17 décembre" },
    ],
    contenu: (
      <>
        <p>
          Gastronomie, grands vins et musique : le jeudi 17 décembre, dès 19 h,{" "}
          <Link href="/lieux/le-patio" className={lien}>Le Patio</Link> organise sa soirée de Noël.
          Aux platines, DJ Dolce Vita. Dans votre sac, votre plus belle bouteille : ici, on la partage.
        </p>
        <h2>Au menu</h2>
        <ul>
          <li><strong>Apéritif :</strong> sélection d&apos;huîtres du chef</li>
          <li><strong>Amuse-bouche :</strong> caillette d&apos;escargot de Bourgogne</li>
          <li><strong>Entrée :</strong> foie gras au coing, pain aux noisettes et aux fruits</li>
          <li><strong>Deuxième entrée :</strong> noix de Saint-Jacques gratinées, sabayon au champagne</li>
          <li><strong>Plat :</strong> autour de la pintade, légumes de Noël, écrasé de pommes de terre au diamant noir</li>
          <li><strong>Fromage :</strong> vacherin et truffe noire</li>
          <li><strong>Dessert :</strong> omelette norvégienne chocolat-mandarine flambée au Grand Marnier</li>
        </ul>
        <h2>Infos pratiques</h2>
        <p>
          Jeudi 17 décembre, dès 19 h. Le Patio Rive Gauche, boulevard Helvétique 19, 1207 Genève.
          Réservation au +41 22 736 66 75.
        </p>
        <p>
          Envie d&apos;une soirée rien qu&apos;à vous ? Le salon du{" "}
          <Link href="/lieux/le-patio-private" className={lien}>Patio Private</Link> se privatise pour vos
          dîners de fin d&apos;année.
        </p>
      </>
    ),
  },
  {
    slug: "bolero-ouvert-le-samedi",
    titre: "Le Boléro ouvre ses portes le samedi (mais pas pour longtemps)",
    date: "2026-12-09",
    resume:
      "Exceptionnellement, Le Boléro ouvre trois samedis de décembre : cocktails de Noël, DJ et tapas méditerranéennes de 17 h à minuit.",
    lieu: "le-bolero",
    couverture: { src: "/lieux/le-bolero/salle.jpg", alt: "La salle du Boléro, grandes tables hautes, suspensions et fleurs" },
    visuels: [
      { src: "/blog/bolero-samedis/christmas-eve.jpg", alt: "Affiche Christmas Eve au Boléro, les samedis 5, 12 et 19 décembre 2026, de 17 h à minuit" },
      { src: "/blog/bolero-samedis/programme.jpg", alt: "Programme : cocktails signatures de Noël, DJ lounge puis funky, disco et house, tapas à partager" },
      { src: "/blog/bolero-samedis/infos.jpg", alt: "De 17 h à minuit, chemin Jean-Baptiste Vandelle 8, Versoix" },
    ],
    contenu: (
      <>
        <p>
          D&apos;habitude, le samedi, <Link href="/lieux/le-bolero" className={lien}>Le Boléro</Link> fait
          relâche. Pas en décembre : pour finir l&apos;année en beauté, il ouvre exceptionnellement les
          samedis 5, 12 et 19 décembre, de 17 h à minuit. Le premier est passé, il en reste deux.
        </p>
        <h2>Christmas Eve au Boléro</h2>
        <ul>
          <li><strong>Au bar :</strong> cocktails signatures de Noël et grands classiques.</li>
          <li><strong>Aux platines :</strong> DJ lounge dès 17 h, puis funky, disco et house dès 20 h.</li>
          <li><strong>À table :</strong> une carte courte de tapas méditerranéennes, faite pour partager.</li>
        </ul>
        <p>Un verre en afterwork, une piste en fin de soirée. Vous venez avec qui ?</p>
        <h2>Infos pratiques</h2>
        <p>
          Samedis 12 et 19 décembre, de 17 h à minuit. Chemin Jean-Baptiste Vandelle 8, 1290 Versoix.
          Réservation au 022 755 16 54.
        </p>
      </>
    ),
  },
  {
    slug: "ciro-trattoria-ouvre-son-cafe",
    titre: "Ciro Trattoria ouvre son café (et ses ciabatte vont faire parler)",
    date: "2026-12-09",
    resume:
      "Nouveau chez Ciro Trattoria : un café et une carte sur le pouce. La star, c'est la ciabatta.",
    lieu: "ciro-trattoria",
    couverture: { src: "/blog/ciro-cafe/ciabatte-trio.jpg", alt: "Trois ciabatte garnies sur des plats en métal, table en bois" },
    contenu: (
      <>
        <p>
          On connaissait <Link href="/lieux/ciro-trattoria" className={lien}>Ciro Trattoria</Link> pour
          ses grandes tablées et ses pâtes fraîches. Voici sa version express : la trattoria ouvre son café,
          avec une nouvelle carte sur le pouce. Petite restauration, snacking, de quoi faire une vraie pause
          sans y passer l&apos;après-midi.
        </p>
        <h2>La grande nouveauté : les ciabatte</h2>
        <p>
          Pain croustillant dehors, moelleux dedans, généreusement garni : la ciabatta est la star de la
          nouvelle carte. À croquer seul ou à deux, avec un verre de rouge si l&apos;envie vous prend.
        </p>
      </>
    ),
    visuels: [
      { src: "/blog/ciro-cafe/ciabatta-vin-rouge.jpg", alt: "Une ciabatta garnie et un verre de vin rouge chez Ciro Trattoria" },
      { src: "/blog/ciro-cafe/ciabatta.jpg", alt: "Ciabatta coupée en deux, roquette et garniture fondante" },
    ],
  },
];

export const EVENEMENTS: Evenement[] = [
  {
    titre: "Soirée pull moche au Wynwood",
    lieu: "wynwood",
    dates: ["2026-12-26"],
    horaire: "16 h à 2 h",
    resume: "Ramenez votre pire pull de Noël, le bar s'occupe du shot. Réservation recommandée.",
    article: "wynwood-soiree-pull-moche",
    visuel: { src: "/blog/wynwood-pull-moche/affiche.jpg", alt: "Affiche de la soirée pull moche au Wynwood" },
  },
  {
    titre: "Menu de Noël à L'Odéon",
    lieu: "l-odeon",
    dates: ["2026-12-18"],
    horaire: "19 h 30, sur réservation",
    resume: "Tarama, plateau de fruits de mer, volaille façon Rossini, omelette norvégienne.",
    article: "odeon-menu-de-noel",
    visuel: { src: "/lieux/l-odeon/salle.jpg", alt: "La salle de L'Odéon dressée" },
  },
  {
    titre: "Christmas Eve au Boléro",
    lieu: "le-bolero",
    dates: ["2026-12-05", "2026-12-12", "2026-12-19"],
    horaire: "17 h à minuit",
    resume: "Cocktails de Noël, DJ lounge puis funky, disco et house, tapas à partager.",
    article: "bolero-ouvert-le-samedi",
    visuel: { src: "/blog/bolero-samedis/christmas-eve.jpg", alt: "Affiche Christmas Eve au Boléro" },
  },
  {
    titre: "Soirée de Noël du Patio et grands vins",
    lieu: "le-patio",
    dates: ["2026-12-17"],
    horaire: "dès 19 h",
    resume: "Menu de Noël en sept temps, DJ Dolce Vita, votre plus belle bouteille à partager.",
    article: "patio-soiree-de-noel",
    visuel: { src: "/blog/patio-noel/annonce.jpg", alt: "Affiche de la soirée de Noël du Patio" },
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

const traduireImage = (img: Image, alts: Record<string, string>): Image => ({ ...img, alt: alts[img.src] ?? img.alt });

/** Article dans la langue de la page (textes anglais dans blog-en.tsx). */
export function localiserArticle(a: Article, langue: Langue): Article {
  const en = langue === "en" ? (ARTICLES_EN[a.slug] ?? GUIDES_EN[a.slug]) : undefined;
  if (!en) return a;
  return {
    ...a,
    titre: en.titre,
    resume: en.resume,
    contenu: en.contenu,
    faq: en.faq ?? a.faq,
    couverture: traduireImage(a.couverture, en.alts),
    visuels: a.visuels?.map((v) => traduireImage(v, en.alts)),
  };
}

/** Soirée de l'agenda dans la langue de la page. */
export function localiserEvenement(e: Evenement, langue: Langue): Evenement {
  const en = langue === "en" ? EVENEMENTS_EN[e.article] : undefined;
  if (!en) return e;
  return { ...e, titre: en.titre, horaire: en.horaire, resume: en.resume, visuel: { ...e.visuel, alt: en.alt } };
}

export function articlesTries(langue: Langue = "fr") {
  return [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).map((a) => localiserArticle(a, langue));
}

/** « 9 décembre 2026 » à partir de AAAA-MM-JJ, sans décalage de fuseau. */
export function dateLongue(iso: string, avecJour = false, langue: Langue = "fr") {
  const [a, m, j] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale(langue), {
    weekday: avecJour ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(a, m - 1, j)));
}

/** Date du jour à Genève, AAAA-MM-JJ. */
export function aujourdhui() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich" }).format(new Date());
}

/** Un article reste « Nouveau » pendant 7 jours après sa date de publication. */
export function estNouveau(date: string, jour = aujourdhui()) {
  const ecart = (Date.parse(jour) - Date.parse(date)) / 86_400_000;
  return ecart >= 0 && ecart < 7;
}

export function nombreNouveaux(jour = aujourdhui()) {
  return ARTICLES.filter((a) => estNouveau(a.date, jour)).length;
}
