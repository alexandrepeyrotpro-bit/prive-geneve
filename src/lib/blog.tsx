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
  /** Article de blog de la soirée (sans article : pas de lien). */
  article?: string;
  /** Nom affiché quand le lieu n'a pas (ou plus) de fiche sur le site. */
  nomLieu?: string;
  visuel: Image;
};

const lien = "font-semibold text-brun underline decoration-or decoration-2 underline-offset-4 hover:text-or";

export const ARTICLES: Article[] = [
  ...GUIDES,
  {
    slug: "art-village-peinture-fluo-geneve",
    titre: "Art Village : la peinture fluo sous lumière noire à Genève",
    date: "2026-12-21",
    resume:
      "Lumière noire et pinceaux fluo : Art Village, aux Pâquis, fait peindre ceux qui ne savent pas dessiner. Idéal pour un EVJF, un anniversaire ou une équipe.",
    lieu: "",
    nomLieu: "Art Village",
    couverture: {
      src: "/blog/art-village/atelier-lumiere-noire.jpg",
      alt: "L'atelier d'Art Village sous lumière noire : participants au chevalet, toiles fluo aux murs et smileys néon",
    },
    visuels: [
      { src: "/blog/art-village/toile-tournesol.jpg", alt: "Une participante peint un tournesol fluo sur sa toile, sous lumière UV" },
      { src: "/blog/art-village/chevalets.jpg", alt: "Toiles sur chevalets qui brillent en vert fluo dans le noir" },
      { src: "/blog/art-village/neon-donut.jpg", alt: "Néon en forme de donut au-dessus d'une toile en cours chez Art Village" },
    ],
    contenu: (
      <>
        <p>
          Vous n&apos;avez plus tenu un pinceau depuis l&apos;école primaire ? Parfait, c&apos;est le
          public visé. <strong>Art Village</strong> a ouvert début décembre au 8, rue du Léman, aux
          Pâquis : un atelier de peinture où l&apos;on éteint la lumière, on allume les néons et on peint
          à la peinture fluorescente sous lumière noire. Résultat : des toiles qui brillent dans le noir,
          et des gens qui ne savaient pas dessiner à 19 h et cherchent où accrocher leur œuvre à 21 h 30.
        </p>
        <h2>Comment se passe un atelier</h2>
        <p>
          Un animateur vous guide étape par étape, du premier coup de pinceau à la dernière touche de
          fluo. Toile, peinture, pinceaux et tablier sont fournis, aucune expérience n&apos;est requise.
          Comptez 2 h à 2 h 30 selon le tableau du jour, et vous repartez avec votre toile sous le bras.
          Seul conseil vestimentaire : venez avec des habits qui ne craignent pas une petite tache.
        </p>
        <h2>Entre amis, en duo ou en équipe</h2>
        <p>
          Les ateliers ont lieu chaque semaine, on réserve sa place en ligne. Mais Art Village se
          privatise aussi pour un événement sur mesure : vous choisissez un tableau parmi ceux de
          l&apos;atelier, ou vous imaginez une œuvre unique avec l&apos;équipe.
        </p>
        <ul>
          <li>
            <strong>EVJF et EVG :</strong> une activité qui change du karaoké, et des photos fluo pour la
            story. Voir nos idées pour un{" "}
            <Link href="/occasions/evjf-evg" className={lien}>EVJF ou un EVG à Genève</Link>.
          </li>
          <li>
            <strong>Anniversaires</strong>, adultes comme enfants : chacun repart avec un souvenir qui
            s&apos;accroche au mur. Plus d&apos;idées sur notre page{" "}
            <Link href="/occasions/anniversaire" className={lien}>anniversaire</Link>.
          </li>
          <li>
            <strong>Team building :</strong> une réunion sous lumière noire, zéro PowerPoint. Idéal en
            ouverture d&apos;un{" "}
            <Link href="/occasions/repas-entreprise" className={lien}>repas d&apos;entreprise</Link>.
          </li>
          <li>
            <strong>Date night :</strong> on oublie le resto-ciné, on peint à deux.
          </li>
        </ul>
        <h2>Le bonus : le concept store</h2>
        <p>
          Sur place, un petit concept store propose papeterie, mugs et idées cadeaux. Pratique quand on
          a encore un cadeau de Noël sur la liste.
        </p>
        <h2>Infos pratiques</h2>
        <p>
          Art Village, rue du Léman 8, 1201 Genève (Pâquis). Réservation des ateliers et demandes
          d&apos;événements privés sur{" "}
          <a href="https://www.artvillage.ch/fr/" className={lien} target="_blank" rel="noopener">
            artvillage.ch
          </a>{" "}
          ou à contact@artvillage.ch. Pour enchaîner sur un dîner après la peinture,{" "}
          <Link href="/lieux" className={lien}>trouvez un lieu à privatiser</Link> pour la suite de la
          soirée.
        </p>
      </>
    ),
    faq: [
      {
        q: "Faut-il savoir dessiner pour participer à un atelier Art Village ?",
        r: "Non. Un animateur vous guide étape par étape, aucune expérience n'est nécessaire.",
      },
      {
        q: "Combien de temps dure un atelier de peinture fluo ?",
        r: "Entre 2 h et 2 h 30 selon le tableau. La durée est indiquée au moment de la réservation.",
      },
      {
        q: "Peut-on privatiser Art Village pour un EVJF, un anniversaire ou un team building ?",
        r: "Oui. L'atelier se privatise pour les anniversaires (adultes et enfants), les EVJF et EVG, les événements d'entreprise et toute autre occasion, avec un tableau au choix ou une œuvre créée sur mesure.",
      },
      {
        q: "Où se trouve Art Village à Genève ?",
        r: "Rue du Léman 8, 1201 Genève, dans le quartier des Pâquis.",
      },
      {
        q: "Que faut-il apporter ?",
        r: "Rien : toile, peinture, pinceaux et tablier sont fournis. Prévoyez des vêtements qui peuvent être un peu salis, et arrivez 15 minutes avant le début.",
      },
    ],
  },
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
      "Nouveau chez Ciro Trattoria à Genève : un café et une carte sur le pouce, à emporter ou sur place. La star, c'est la ciabatta.",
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
    nomLieu: "L'Odéon",
    visuel: { src: "/agenda/odeon-noel.jpg", alt: "La salle de L'Odéon dressée" },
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
    nomLieu: "Le Patio Rive Gauche",
    visuel: { src: "/agenda/patio-noel.jpg", alt: "Affiche de la soirée de Noël du Patio" },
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
  const en = langue === "en" ? EVENEMENTS_EN[e.article ?? e.lieu] : undefined;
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
