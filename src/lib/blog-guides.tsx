import Link from "next/link";
import type { Article } from "./blog";
import type { ArticleEn } from "./blog-en";

/**
 * Guides du blog (SEO, 13 déc. 2026, validés par Alexandre) : un guide par occasion,
 * construit autour des questions que les gens posent à Google, avec une FAQ (JSON-LD FAQPage).
 * Seuls les lieux dont les infos sont validées sont cités. Pas de prix, pas de délai promis.
 * Fichier généré puis relu ; on peut l'éditer à la main.
 */

const lien = "font-semibold text-brun underline decoration-or decoration-2 underline-offset-4 hover:text-or";

export const GUIDES: Article[] = [
  {
    slug: "ou-feter-son-anniversaire-a-geneve",
    titre: "O\u00f9 f\u00eater son anniversaire \u00e0 Gen\u00e8ve ? 4 lieux \u00e0 privatiser",
    date: "2026-12-13",
    resume: "30 ans, 40 ans, 60 ans de papa : o\u00f9 f\u00eater un anniversaire \u00e0 Gen\u00e8ve, pour 15 ou 200 invit\u00e9s ? Nos r\u00e9ponses, avec quatre lieux qui se privatisent.",
    lieu: "",
    nomLieu: "Tchintchin",
    occasion: "anniversaire",
    couverture: { src: "/lieux/les-trois-verres/dessert.jpg", alt: "Moelleux au chocolat, cr\u00e8me et cerises aux Trois Verres" },
    visuels: [
      { src: "/lieux/fresha/salle.jpg", alt: "La grande salle lumineuse de Fresha, tables dress\u00e9es et baies vitr\u00e9es" },
      { src: "/lieux/le-bolero/bruschetta.jpg", alt: "Planche de bruschettas tomate, burrata et pesto au Bol\u00e9ro" },
      { src: "/lieux/creperie-du-molard/galettes.jpg", alt: "Galettes de sarrasin et bol\u00e9es de cidre \u00e0 la Cr\u00eaperie du Molard" },
    ],
    faq: [
      { q: "Peut-on apporter son propre g\u00e2teau d'anniversaire ?", r: "Cela d\u00e9pend du lieu. Aux Trois Verres, le g\u00e2teau peut faire partie du menu de groupe. Ailleurs, pr\u00e9cisez-le dans votre demande, la r\u00e9ponse viendra avec l'offre." },
      { q: "Faut-il privatiser tout le restaurant ?", r: "Non. La plupart des lieux proposent un espace ou une grande tabl\u00e9e pour un groupe, et se privatisent en entier seulement pour les grandes f\u00eates." },
      { q: "La demande sur Tchintchin est-elle payante ?", r: "Non, elle est gratuite et sans engagement. Vous recevez des offres des lieux et vous choisissez." },
    ],
    contenu: (
      <>
        <p>Vous avez un âge rond qui approche et une seule certitude : pas question de faire ça dans votre salon. Voici les questions qu&apos;on nous pose le plus, et quatre lieux de notre sélection dont les infos ont été validées avec chaque établissement.</p>
        <h2>Où fêter ses 30 ou 40 ans à Genève ?</h2>
        <p>Pour un dîner qui se termine tard, <Link href="/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link> cochent toutes les cases : un bistrot italien chic à Plainpalais, des lustres en verre de Murano, une cave de plus de 240 vins et un repas de groupe dès 16 personnes qui peut inclure le gâteau d&apos;anniversaire. Le vendredi et le samedi, on peut rester jusqu&apos;à 2 h.</p>
        <p>Vous voulez danser ? <Link href="/lieux/fresha" className={lien}>Fresha</Link>, à Plan-les-Ouates, propose un cocktail avec piste de danse dans sa grande salle, et une équipe events qui s&apos;occupe de la déco et des animations.</p>
        <h2>Où fêter un anniversaire avec beaucoup d&apos;invités ?</h2>
        <p>Quand la liste dépasse la centaine, il faut de la place. <Link href="/lieux/fresha" className={lien}>Fresha</Link> réunit six espaces, dont deux terrasses, à privatiser ensemble ou séparément. <Link href="/lieux/le-bolero" className={lien}>Le Boléro</Link>, à Versoix, se privatise en partie ou en entier, avec une terrasse plantée d&apos;agrumes, des cocktails dînatoires et des buffets.</p>
        <h2>Et pour un anniversaire plus simple, ou en famille ?</h2>
        <p>En plein centre, la <Link href="/lieux/creperie-du-molard" className={lien}>Crêperie du Molard</Link> propose un menu groupe dès 20 personnes : une galette de sarrasin sans gluten, une crêpe bretonne et une boisson. Options végétariennes, véganes et halal : tout le monde mange, même la cousine qui ne mange rien.</p>
        <h2>Combien de temps à l&apos;avance réserver ?</h2>
        <p>Le plus tôt possible pour un vendredi ou un samedi soir : quelques semaines d&apos;avance vous laissent le choix. Indiquez dans votre demande le nombre d&apos;invités, un budget par personne et ce dont vous avez besoin (DJ, gâteau, micro pour les discours).</p>
        <p>Prêt à lancer les invitations ? Décrivez la fête sur notre page <Link href="/occasions/anniversaire" className={lien}>anniversaire</Link>, les lieux disponibles vous répondent avec une offre.</p>
      </>
    ),
  },
  {
    slug: "ou-faire-un-evjf-ou-un-evg-a-geneve",
    titre: "O\u00f9 faire un EVJF ou un EVG \u00e0 Gen\u00e8ve ? Nos 3 adresses",
    date: "2026-12-13",
    resume: "Ap\u00e9ro, d\u00eener, soir\u00e9e qui d\u00e9borde : o\u00f9 organiser un enterrement de vie de jeune fille ou de gar\u00e7on \u00e0 Gen\u00e8ve, et comment s'y prendre ? Nos r\u00e9ponses.",
    lieu: "",
    nomLieu: "Tchintchin",
    occasion: "evjf-evg",
    couverture: { src: "/lieux/le-bolero/salle-2.jpg", alt: "Tables hautes devant les baies vitr\u00e9es du Bol\u00e9ro" },
    visuels: [
      { src: "/lieux/le-bolero/calamars.jpg", alt: "Calamars frits, panisses et verre de blanc au Bol\u00e9ro" },
      { src: "/lieux/fresha/banquettes.jpg", alt: "Coin banquettes, mur de pierre et mur v\u00e9g\u00e9tal chez Fresha" },
      { src: "/lieux/creperie-du-molard/salle.jpg", alt: "La salle de la Cr\u00eaperie du Molard, banquette en cuir et grandes vitrines" },
    ],
    faq: [
      { q: "Peut-on venir d\u00e9guis\u00e9s ?", r: "On n'a jamais vu un lieu refuser un voile ou une couronne. Pour les costumes plus ambitieux, pr\u00e9cisez-le dans la demande." },
      { q: "Peut-on pr\u00e9voir un karaok\u00e9 ou un DJ ?", r: "Oui, cochez les animations souhait\u00e9es dans le formulaire (DJ, karaok\u00e9, photobooth, photographe). Chaque lieu vous dit ce qui est possible chez lui." },
      { q: "Combien co\u00fbte la demande ?", r: "Rien : la demande est gratuite et sans engagement." },
    ],
    contenu: (
      <>
        <p>La future mariée ou le futur marié mérite mieux qu&apos;une table coincée entre deux anniversaires. Voici les questions qu&apos;on se pose en organisant un EVJF ou un EVG, et trois lieux de notre sélection, aux infos validées, qui jouent le jeu.</p>
        <h2>Où enchaîner apéro, dîner et soirée au même endroit ?</h2>
        <p>À Versoix, <Link href="/lieux/le-bolero" className={lien}>Le Boléro</Link> a tout pour une soirée qui dure : cocktails, tapas, menus de fête ou buffets, et le soir jusqu&apos;à 2 h. Pour marquer le coup, il propose aussi des ateliers comme le bar à huîtres ou la découpe de jambon ibérique.</p>
        <p>À Plan-les-Ouates, <Link href="/lieux/fresha" className={lien}>Fresha</Link> enchaîne le bar et le coin lounge pour l&apos;apéro, puis la grande salle pour un dîner ou un cocktail avec piste de danse. Ses espaces se privatisent dès 20 personnes.</p>
        <h2>Une adresse décontractée en plein centre ?</h2>
        <p>La <Link href="/lieux/creperie-du-molard" className={lien}>Crêperie du Molard</Link>, dans les Rues Basses, sert galettes de sarrasin, crêpes et cidre breton, avec un menu groupe dès 20 personnes. Parfait pour un déjeuner avant l&apos;après-midi d&apos;activités, ou pour un EVJF qui change.</p>
        <h2>Comment venir quand le groupe arrive de partout ?</h2>
        <p>Le Boléro est accessible en train (CFF et Léman Express) et dispose d&apos;un grand parking souterrain. Pratique quand la moitié du groupe vient de Lausanne et que personne ne veut être le conducteur désigné.</p>
        <h2>Combien de temps à l&apos;avance réserver ?</h2>
        <p>Quelques semaines avant si possible, surtout pour un samedi soir. Indiquez un budget par personne : les offres seront faciles à partager avec le groupe avant de valider la cagnotte.</p>
        <p>Le programme est prêt ? Décrivez-le sur notre page <Link href="/occasions/evjf-evg" className={lien}>EVJF / EVG</Link>, les lieux disponibles vous répondent avec une offre.</p>
      </>
    ),
  },
  {
    slug: "ou-organiser-un-repas-de-bapteme-a-geneve",
    titre: "O\u00f9 organiser un repas de bapt\u00eame \u00e0 Gen\u00e8ve ?",
    date: "2026-12-13",
    resume: "D\u00e9jeuner du dimanche, enfants \u00e0 table, grands-parents \u00e0 m\u00e9nager : o\u00f9 organiser le repas de bapt\u00eame \u00e0 Gen\u00e8ve ? Nos r\u00e9ponses et quatre lieux \u00e0 privatiser.",
    lieu: "",
    nomLieu: "Tchintchin",
    occasion: "",
    couverture: { src: "/lieux/fresha/salle-2.jpg", alt: "La salle de Fresha, banquettes bleues et bonsa\u00ef devant les baies vitr\u00e9es" },
    visuels: [
      { src: "/lieux/le-bolero/salle.jpg", alt: "La salle du Bol\u00e9ro, grandes tables hautes, suspensions et fleurs" },
      { src: "/lieux/les-trois-verres/table.jpg", alt: "Table dress\u00e9e aux Trois Verres, plats et verres de vin" },
      { src: "/lieux/creperie-du-molard/galettes.jpg", alt: "Galettes de sarrasin et bol\u00e9es de cidre \u00e0 la Cr\u00eaperie du Molard" },
    ],
    faq: [
      { q: "Peut-on pr\u00e9voir une animation pour les enfants ?", r: "Oui, cochez \u00ab Animation enfants \u00bb dans le formulaire. Le lieu vous dira ce qu'il propose ou ce que vous pouvez faire venir." },
      { q: "Peut-on apporter la drag\u00e9e ou le g\u00e2teau du bapt\u00eame ?", r: "Cela d\u00e9pend du lieu : pr\u00e9cisez-le dans votre demande, la r\u00e9ponse viendra avec l'offre." },
      { q: "Faut-il privatiser tout le restaurant ?", r: "Pas forc\u00e9ment : un espace ou une grande tabl\u00e9e suffit souvent. Pour un dimanche au Bol\u00e9ro, c'est la privatisation compl\u00e8te." },
    ],
    contenu: (
      <>
        <p>Après la cérémonie, tout le monde a faim, les enfants courent partout et tante Monique cherche une chaise. Voici les questions à se poser pour le repas de baptême, et quatre lieux de notre sélection aux infos validées.</p>
        <h2>Peut-on privatiser un restaurant le dimanche midi ?</h2>
        <p>Oui, mais pas partout. <Link href="/lieux/le-bolero" className={lien}>Le Boléro</Link>, à Versoix, ouvre le dimanche uniquement en privatisation complète : idéal pour un baptême où la famille a le lieu pour elle. En semaine et le samedi, il reçoit à midi jusqu&apos;à 16 h 30. <Link href="/lieux/fresha" className={lien}>Fresha</Link>, à Plan-les-Ouates, est ouvert tous les jours dès 8 h, avec des horaires adaptables sur demande.</p>
        <h2>Repas assis ou buffet ?</h2>
        <p>Avec des enfants, le buffet a souvent la cote : chacun se sert à son rythme. Le Boléro propose des buffets (antipasti, burrata, grillades, risotto, desserts maison), Fresha un walking buffet en terrasse. Pour un déjeuner assis plus classique, <Link href="/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link> proposent un menu de groupe dès 16 personnes.</p>
        <h2>Un lieu qui convient à tous les régimes ?</h2>
        <p>La <Link href="/lieux/creperie-du-molard" className={lien}>Crêperie du Molard</Link> a des options végétariennes, véganes et halal, et ses galettes 100 % sarrasin sont sans gluten. Et les crêpes au caramel au beurre salé maison mettent les enfants d&apos;accord.</p>
        <h2>Combien de temps à l&apos;avance réserver ?</h2>
        <p>Dès que la date de la cérémonie est fixée. Indiquez le nombre d&apos;adultes et d&apos;enfants, l&apos;heure de fin de la cérémonie et un budget par personne : les lieux vous répondent avec une offre adaptée.</p>
        <p>Envoyez votre <Link href="/demande" className={lien}>demande</Link> : elle est gratuite et sans engagement.</p>
      </>
    ),
  },
  {
    slug: "ou-feter-ses-fiancailles-a-geneve",
    titre: "O\u00f9 f\u00eater ses fian\u00e7ailles \u00e0 Gen\u00e8ve ? 3 lieux \u00e0 privatiser",
    date: "2026-12-13",
    resume: "D\u00eener intime ou grande f\u00eate pour annoncer la nouvelle : o\u00f9 f\u00eater ses fian\u00e7ailles \u00e0 Gen\u00e8ve, et comment l'organiser ? Nos r\u00e9ponses et trois lieux valid\u00e9s.",
    lieu: "",
    nomLieu: "Tchintchin",
    occasion: "",
    couverture: { src: "/lieux/les-trois-verres/bar.jpg", alt: "Le bar et les lustres des Trois Verres" },
    visuels: [
      { src: "/lieux/les-trois-verres/oeufs-truffe.jpg", alt: "Truffe r\u00e2p\u00e9e sur des \u0153ufs au plat aux Trois Verres" },
      { src: "/lieux/le-bolero/salle-2.jpg", alt: "Tables hautes devant les baies vitr\u00e9es du Bol\u00e9ro" },
      { src: "/lieux/fresha/salle-banquettes.jpg", alt: "Banquettes en velours bleu et mur v\u00e9g\u00e9tal chez Fresha" },
    ],
    faq: [
      { q: "Peut-on f\u00eater ses fian\u00e7ailles dans un restaurant sans le privatiser enti\u00e8rement ?", r: "Oui. Selon le nombre d'invit\u00e9s, un espace ou une grande tabl\u00e9e suffit souvent." },
      { q: "Peut-on choisir les vins ?", r: "Oui, les lieux proposent leurs formules boissons avec l'offre. Aux Trois Verres, la cave compte plus de 240 r\u00e9f\u00e9rences." },
      { q: "La demande engage-t-elle \u00e0 quelque chose ?", r: "Non, elle est gratuite et sans engagement : vous comparez les offres avant de dire oui (une deuxi\u00e8me fois)." },
    ],
    contenu: (
      <>
        <p>Elle a dit oui (ou il a dit oui). Reste à l&apos;annoncer à tout le monde, de préférence autour d&apos;une belle table. Voici les questions qu&apos;on se pose, et trois lieux de notre sélection aux infos validées.</p>
        <h2>Où organiser un dîner de fiançailles élégant ?</h2>
        <p><Link href="/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link>, à Plainpalais, c&apos;est le décor qu&apos;il faut pour trinquer : pierres apparentes, lustres en verre de Murano et une cave de plus de 240 vins d&apos;Italie, de Suisse et de France. Déjeuner ou dîner assis dès 16 personnes, ou cocktail dînatoire.</p>
        <h2>Et pour une grande fête avec les deux familles ?</h2>
        <p><Link href="/lieux/le-bolero" className={lien}>Le Boléro</Link>, à Versoix, se privatise en partie ou en entier, avec quatre ambiances dont une terrasse plantée d&apos;agrumes. Les ateliers (bar à huîtres, pâtes dans la meule de parmesan) donnent à la soirée un air de fête. <Link href="/lieux/fresha" className={lien}>Fresha</Link>, à Plan-les-Ouates, a un salon privé pour un dîner assis et une grande salle pour un cocktail avec piste de danse.</p>
        <h2>Comment faire une annonce surprise ?</h2>
        <p>Dites-le dans votre demande : les lieux ont l&apos;habitude des discours et des surprises. Cochez le micro, la décoration ou le photographe dans le formulaire, et précisez le moment de l&apos;annonce.</p>
        <h2>Combien de temps à l&apos;avance réserver ?</h2>
        <p>Quelques semaines si possible, surtout pour un week-end. Donnez une fourchette d&apos;invités et un budget par personne, même approximatifs.</p>
        <p>Envoyez votre <Link href="/demande" className={lien}>demande</Link> : elle est gratuite et sans engagement.</p>
      </>
    ),
  },
  {
    slug: "coup-de-coeur-les-trois-verres",
    titre: "Coup de c\u0153ur : pourquoi on craque pour Les Trois Verres ?",
    date: "2026-12-14",
    resume: "Lustres de Murano, cave de 240 vins, cuisine italienne de saison pr\u00e8s du Victoria Hall : notre premier coup de c\u0153ur, ce sont Les Trois Verres.",
    lieu: "les-trois-verres",
    nomLieu: "",
    occasion: "",
    couverture: { src: "/lieux/les-trois-verres/salle.jpg", alt: "La salle des Trois Verres, lustre, murs en pierre et grande fresque au logo" },
    visuels: [
      { src: "/lieux/les-trois-verres/oeufs-truffe.jpg", alt: "Truffe r\u00e2p\u00e9e sur des \u0153ufs au plat aux Trois Verres" },
      { src: "/lieux/les-trois-verres/bar.jpg", alt: "Le bar et les lustres des Trois Verres" },
      { src: "/lieux/les-trois-verres/dessert.jpg", alt: "Moelleux au chocolat, cr\u00e8me et cerises aux Trois Verres" },
    ],
    faq: [
      { q: "O\u00f9 se trouvent Les Trois Verres ?", r: "Rue Hornung, \u00e0 Plainpalais, \u00e0 deux pas du Victoria Hall, entre le quartier des banques et les th\u00e9\u00e2tres." },
      { q: "Peut-on privatiser Les Trois Verres pour un anniversaire ?", r: "Oui : repas de groupe d\u00e8s 16 personnes, avec le g\u00e2teau d'anniversaire possible, ou cocktail d\u00eenatoire d\u00e8s 20 personnes." },
      { q: "Jusqu'\u00e0 quelle heure peut-on rester ?", r: "Du lundi au mercredi jusqu'\u00e0 minuit, le jeudi jusqu'\u00e0 1 h, le vendredi et le samedi jusqu'\u00e0 2 h." },
    ],
    contenu: (
      <>
        <p>Chaque lundi, on vous présente un lieu de notre sélection qu&apos;on a envie de privatiser tout de suite. Pour ouvrir la rubrique, direction Plainpalais et <Link href="/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link>.</p>
        <h2>Qu&apos;est-ce qui rend Les Trois Verres si particuliers ?</h2>
        <p>Rue Hornung, entre le quartier des banques et les théâtres, le décor fait son effet : pierres apparentes, parquet, grandes baies vitrées et trois lustres en verre de Murano, dont une pièce unique de 2 000 ornements soufflés à la main. Le genre d&apos;endroit où l&apos;on parle un peu moins fort, juste pour mieux regarder le plafond.</p>
        <h2>Qu&apos;est-ce qu&apos;on mange (et qu&apos;est-ce qu&apos;on boit) ?</h2>
        <p>Le chef Daniele Piccinini signe une cuisine italienne bistronomique de saison. Côté verres, la cave aligne plus de 240 vins d&apos;Italie, de Suisse et de France. Avec un nom pareil, on aurait été déçus du contraire.</p>
        <h2>Pour quel événement le privatiser ?</h2>
        <p>Un anniversaire qui mérite un beau décor, un repas d&apos;équipe, un dîner de fiançailles : Les Trois Verres proposent un repas de groupe dès 16 personnes (menu 3, 4 ou 5 plats, gâteau d&apos;anniversaire possible) ou un cocktail dînatoire dès 20 personnes, avec ou sans piste de danse. Une terrasse est ouverte toute l&apos;année, et le vendredi et le samedi, on peut rester jusqu&apos;à 2 h.</p>
        <p>Envie d&apos;y fêter quelque chose ? Voyez <Link href="/lieux/les-trois-verres" className={lien}>la fiche des Trois Verres</Link> et demandez une offre.</p>
      </>
    ),
  },
  {
    slug: "coup-de-coeur-fresha",
    titre: "Coup de cœur : pourquoi on craque pour Fresha ?",
    date: "2026-12-21",
    resume: "Pizzeria, bar, coffee shop, deux terrasses et six espaces à privatiser à Plan-les-Ouates : cette semaine, notre coup de cœur, c'est Fresha.",
    lieu: "fresha",
    nomLieu: "",
    occasion: "",
    couverture: { src: "/lieux/fresha/salle.jpg", alt: "La grande salle lumineuse de Fresha, tables dressées et baies vitrées" },
    visuels: [
      { src: "/lieux/fresha/salle-banquettes.jpg", alt: "Banquettes en velours bleu et mur végétal chez Fresha" },
      { src: "/lieux/fresha/tables.jpg", alt: "Longues tables dressées dans la salle de Fresha" },
      { src: "/lieux/fresha/banquettes.jpg", alt: "Coin banquettes, mur de pierre et mur végétal chez Fresha" },
    ],
    faq: [
      { q: "Où se trouve Fresha ?", r: "Route de Saint-Julien, à Plan-les-Ouates, au sud de Genève. Pratique pour les équipes du coin et pour les invités qui viennent en voiture." },
      { q: "Peut-on privatiser seulement une partie de Fresha ?", r: "Oui : les six espaces (salle, salon, bar, coffee shop et deux terrasses) se privatisent ensemble ou séparément, dès 20 personnes." },
      { q: "Combien de personnes peut-on recevoir chez Fresha ?", r: "De 20 personnes dans le salon jusqu'à 550 personnes en privatisant tout le lieu, terrasses comprises." },
      { q: "Quels types d'événements y organiser ?", r: "Repas d'entreprise, réunion au salon, apéro au bar, anniversaire avec piste de danse, walking buffet en terrasse. Une équipe events s'occupe de l'organisation." },
    ],
    contenu: (
      <>
        <p>Chaque lundi, on vous présente un lieu de notre sélection qu&apos;on a envie de privatiser tout de suite. Cette semaine, cap au sud de Genève, à Plan-les-Ouates, chez <Link href="/lieux/fresha" className={lien}>Fresha</Link>.</p>
        <h2>Qu&apos;est-ce que Fresha a de différent ?</h2>
        <p>Fresha, ce n&apos;est pas un restaurant, c&apos;est plutôt cinq en un : un restaurant, une pizzeria, un bar, un comptoir healthy et un coffee shop, sous le même toit et avec deux terrasses. La salle est grande et lumineuse, avec des baies vitrées, des banquettes en velours bleu et un mur végétal. On arrive pour un café, on repart après le dernier verre.</p>
        <h2>Pourquoi c&apos;est pratique pour un événement ?</h2>
        <p>Parce que tout se découpe. Le salon privé accueille une réunion ou un dîner assis, le bar et le coin lounge font l&apos;apéro, la grande terrasse se prête à un walking buffet et la salle du restaurant passe en cocktail avec piste de danse. Les six espaces se privatisent ensemble ou séparément, dès 20 personnes et jusqu&apos;à 550 pour tout le lieu.</p>
        <h2>Qu&apos;est-ce qu&apos;on y mange ?</h2>
        <p>De la cuisine italienne, des pizzas, et des formules de groupe pensées pour les événements : un repas de 3, 4 ou 5 plats dès 15 personnes, ou un cocktail avec pièces salées et sucrées dès 20 personnes. L&apos;équipe events s&apos;occupe du reste, de la mise en place aux animations.</p>
        <h2>Pour quelle occasion on le réserve ?</h2>
        <p>Le repas d&apos;équipe de janvier (celui qu&apos;on n&apos;a pas réussi à caser avant les fêtes), un anniversaire avec beaucoup de monde, un EVJF qui commence au bar et finit sur la piste. Fresha est ouvert tous les jours de 8 h à minuit, et les horaires s&apos;adaptent sur demande.</p>
        <p>Envie d&apos;y organiser quelque chose ? Voyez <Link href="/lieux/fresha" className={lien}>la fiche de Fresha</Link> et demandez une offre.</p>
      </>
    ),
  },
  {
    slug: "coup-de-coeur-le-bolero",
    titre: "Coup de cœur : pourquoi on craque pour Le Boléro ?",
    date: "2026-12-28",
    resume: "Quatre ambiances, une terrasse plantée d'agrumes et des ateliers bar à huîtres ou parmesan à Versoix : cette semaine, notre coup de cœur, c'est Le Boléro.",
    lieu: "le-bolero",
    nomLieu: "",
    occasion: "",
    couverture: { src: "/lieux/le-bolero/salle.jpg", alt: "La salle du Boléro, grandes tables hautes, suspensions et fleurs" },
    visuels: [
      { src: "/lieux/le-bolero/bruschetta.jpg", alt: "Planche de bruschettas tomate, burrata et pesto au Boléro" },
      { src: "/lieux/le-bolero/calamars.jpg", alt: "Calamars frits, panisses et verre de blanc au Boléro" },
      { src: "/lieux/le-bolero/houmous.jpg", alt: "Houmous et chips de pain grillé au Boléro" },
    ],
    faq: [
      { q: "Où se trouve Le Boléro ?", r: "À Versoix, au bord du Léman, à un quart d'heure de Genève. On y va en train (CFF et Léman Express), et il y a un grand parking souterrain." },
      { q: "Peut-on privatiser seulement une partie du Boléro ?", r: "Oui : le restaurant se privatise en partie ou en entier, avec quatre espaces (Musica, Dolce Vita, Mangia bene et la terrasse Solaire)." },
      { q: "Combien de personnes peut-on recevoir au Boléro ?", r: "Jusqu'à 90 personnes à table, 200 en cocktail dînatoire et 300 sur la terrasse." },
      { q: "Peut-on privatiser Le Boléro le dimanche ?", r: "Oui, mais uniquement en privatisation complète. Du lundi au samedi, c'est possible à midi ou le soir, jusqu'à 2 h." },
    ],
    contenu: (
      <>
        <p>Chaque lundi, on vous présente un lieu de notre sélection qu&apos;on a envie de privatiser tout de suite. Cette semaine, on longe le lac jusqu&apos;à Versoix, direction <Link href="/lieux/le-bolero" className={lien}>Le Boléro</Link>.</p>
        <h2>Qu&apos;est-ce qui rend Le Boléro si attachant ?</h2>
        <p>C&apos;est un bistro méditerranéen chaleureux, avec grandes tables hautes, suspensions et fleurs, qui donne envie de commander « encore une petite planche ». Surtout, il a quatre ambiances sous le même toit : l&apos;espace Musica et ses barriques de vin, l&apos;espace Dolce Vita et ses tables hautes, la salle design Mangia bene et la terrasse Solaire, plantée d&apos;agrumes.</p>
        <h2>Qu&apos;est-ce qu&apos;on y mange ?</h2>
        <p>Une cuisine méditerranéenne généreuse : bruschettas à la burrata, calamars frits, houmous, et des menus de fête pensés pour les groupes. Le vrai plus, ce sont les ateliers : bar à huîtres, découpe de jambon ibérique ou pâtes tournées dans la meule de parmesan. De quoi occuper les invités qui n&apos;osaient pas parler aux autres.</p>
        <h2>Pour quel événement le privatiser ?</h2>
        <p>Un repas d&apos;équipe en janvier, un grand anniversaire, un EVJF ou un EVG qui commence en cocktail et finit tard : Le Boléro reçoit jusqu&apos;à 90 personnes à table, 200 en cocktail dînatoire et 300 sur la terrasse. Il se privatise en partie ou en entier, à midi (jusqu&apos;à 16 h 30) ou le soir (jusqu&apos;à 2 h), et le dimanche en privatisation complète.</p>
        <h2>Et pour venir ?</h2>
        <p>Versoix est à un quart d&apos;heure de Genève, avec le train (CFF et Léman Express) et un grand parking souterrain. Personne n&apos;aura d&apos;excuse pour arriver en retard.</p>
        <p>Envie d&apos;y fêter quelque chose ? Voyez <Link href="/lieux/le-bolero" className={lien}>la fiche du Boléro</Link> et demandez une offre.</p>
      </>
    ),
  },
];

export const GUIDES_EN: Record<string, ArticleEn> = {
  "ou-feter-son-anniversaire-a-geneve": {
    titre: "Where to celebrate a birthday in Geneva? 4 venues to book",
    resume: "A 30th, a 40th or dad's 60th: where to celebrate a birthday in Geneva, for 15 or 200 guests? Our answers, with four venues you can book.",
    alts: {
      "/lieux/les-trois-verres/dessert.jpg": "Chocolate fondant, cream and cherries at Les Trois Verres",
      "/lieux/fresha/salle.jpg": "Fresha's big bright dining room, tables set and bay windows",
      "/lieux/le-bolero/bruschetta.jpg": "Board of tomato, burrata and pesto bruschetta at Le Bol\u00e9ro",
      "/lieux/creperie-du-molard/galettes.jpg": "Buckwheat galettes and bowls of cider at Cr\u00eaperie du Molard",
    },
    faq: [
      { q: "Can you bring your own birthday cake?", r: "It depends on the venue. At Les Trois Verres, the cake can be part of the group menu. Elsewhere, mention it in your request and the answer will come with the offer." },
      { q: "Do you have to book the whole restaurant?", r: "No. Most venues offer a space or a long table for a group, and are booked in full only for big parties." },
      { q: "Does a request on Tchintchin cost anything?", r: "No, it's free and without commitment. You get offers from venues and you choose." },
    ],
    contenu: (
      <>
        <p>A round number is coming up and you&apos;re sure of one thing: you&apos;re not doing it in your living room. Here are the questions we get asked most, and four venues from our selection whose details have been checked with each venue.</p>
        <h2>Where to celebrate a 30th or 40th in Geneva?</h2>
        <p>For a dinner that runs late, <Link href="/en/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link> ticks every box: a chic Italian bistro in Plainpalais, Murano glass chandeliers, a cellar of over 240 wines and a group meal from 16 guests that can include the birthday cake. On Fridays and Saturdays you can stay until 2 am.</p>
        <p>Want to dance? <Link href="/en/lieux/fresha" className={lien}>Fresha</Link>, in Plan-les-Ouates, offers drinks with a dance floor in its big room, and an events team that handles decorations and entertainment.</p>
        <h2>Where to celebrate a birthday with lots of guests?</h2>
        <p>When the list tops a hundred, you need space. <Link href="/en/lieux/fresha" className={lien}>Fresha</Link> has six spaces, including two terraces, to book together or separately. <Link href="/en/lieux/le-bolero" className={lien}>Le Boléro</Link>, in Versoix, can be booked in part or in full, with a terrace planted with citrus trees, standing dinners and buffets.</p>
        <h2>And for a simpler or family birthday?</h2>
        <p>Right in the centre, <Link href="/en/lieux/creperie-du-molard" className={lien}>Crêperie du Molard</Link> offers a group menu from 20 guests: a gluten-free buckwheat galette, a Breton crêpe and a drink. Vegetarian, vegan and halal options: everyone eats, even the cousin who eats nothing.</p>
        <h2>How far ahead should you book?</h2>
        <p>As early as you can for a Friday or Saturday night: a few weeks&apos; notice gives you choice. In your request, give the number of guests, a budget per person and what you need (DJ, cake, mic for speeches).</p>
        <p>Ready to send the invitations? Tell us about the party on our <Link href="/en/occasions/anniversaire" className={lien}>birthday</Link> page and available venues reply with an offer.</p>
      </>
    ),
  },
  "ou-faire-un-evjf-ou-un-evg-a-geneve": {
    titre: "Where to have a hen or stag party in Geneva? Our 3 picks",
    resume: "Drinks, dinner, a night that gets out of hand: where to throw a hen or stag party in Geneva, and how to go about it? Our answers.",
    alts: {
      "/lieux/le-bolero/salle-2.jpg": "High tables in front of the bay windows at Le Bol\u00e9ro",
      "/lieux/le-bolero/calamars.jpg": "Fried squid, panisse and a glass of white at Le Bol\u00e9ro",
      "/lieux/fresha/banquettes.jpg": "Banquette corner, stone wall and green wall at Fresha",
      "/lieux/creperie-du-molard/salle.jpg": "The dining room at Cr\u00eaperie du Molard, leather banquette and large windows",
    },
    faq: [
      { q: "Can we come in fancy dress?", r: "We've never seen a venue turn away a veil or a crown. For more ambitious costumes, mention it in the request." },
      { q: "Can we have karaoke or a DJ?", r: "Yes, tick the entertainment you want in the form (DJ, karaoke, photo booth, photographer). Each venue tells you what it can do." },
      { q: "How much does the request cost?", r: "Nothing: the request is free and without commitment." },
    ],
    contenu: (
      <>
        <p>The bride or groom-to-be deserves better than a table squeezed between two birthday parties. Here are the questions people ask when planning a hen or stag party, and three venues from our selection, with checked details, that are up for it.</p>
        <h2>Where to go from drinks to dinner to party in one place?</h2>
        <p>In Versoix, <Link href="/en/lieux/le-bolero" className={lien}>Le Boléro</Link> has everything for a long night: cocktails, tapas, festive menus or buffets, and evenings until 2 am. To make it memorable, it also offers showpieces such as an oyster bar or Iberian ham carving.</p>
        <p>In Plan-les-Ouates, <Link href="/en/lieux/fresha" className={lien}>Fresha</Link> goes from the bar and lounge corner for drinks to the big room for dinner or drinks with a dance floor. Its spaces can be booked from 20 guests.</p>
        <h2>A laid-back spot in the city centre?</h2>
        <p><Link href="/en/lieux/creperie-du-molard" className={lien}>Crêperie du Molard</Link>, in the old town shopping streets, serves buckwheat galettes, crêpes and Breton cider, with a group menu from 20 guests. Perfect for lunch before an afternoon of activities, or for something different.</p>
        <h2>How do you get there when the group comes from all over?</h2>
        <p>Le Boléro can be reached by train (CFF and Léman Express) and has a big underground car park. Handy when half the group is coming from Lausanne and nobody wants to be the designated driver.</p>
        <h2>How far ahead should you book?</h2>
        <p>A few weeks ahead if possible, especially for a Saturday night. Give a budget per person: the offers will be easy to share with the group before you confirm the kitty.</p>
        <p>Plan ready? Describe it on our <Link href="/en/occasions/evjf-evg" className={lien}>hen / stag party</Link> page and available venues reply with an offer.</p>
      </>
    ),
  },
  "ou-organiser-un-repas-de-bapteme-a-geneve": {
    titre: "Where to hold a christening lunch in Geneva?",
    resume: "Sunday lunch, children at the table, grandparents to look after: where to hold a christening lunch in Geneva? Our answers and four venues to book.",
    alts: {
      "/lieux/fresha/salle-2.jpg": "Fresha's dining room, blue banquettes and a bonsai in front of the bay windows",
      "/lieux/le-bolero/salle.jpg": "Le Bol\u00e9ro's dining room, high tables, pendant lights and flowers",
      "/lieux/les-trois-verres/table.jpg": "Table set at Les Trois Verres, dishes and glasses of wine",
      "/lieux/creperie-du-molard/galettes.jpg": "Buckwheat galettes and bowls of cider at Cr\u00eaperie du Molard",
    },
    faq: [
      { q: "Can we plan entertainment for the children?", r: "Yes, tick \"Kids' entertainment\" in the form. The venue will tell you what it offers or what you can bring in." },
      { q: "Can we bring the sugared almonds or the christening cake?", r: "It depends on the venue: mention it in your request and the answer will come with the offer." },
      { q: "Do we have to book the whole restaurant?", r: "Not necessarily: a space or a long table is often enough. For a Sunday at Le Bol\u00e9ro, it's full private hire." },
    ],
    contenu: (
      <>
        <p>After the ceremony, everyone is hungry, the kids are running around and Aunt Monique is looking for a chair. Here are the questions to ask for the christening lunch, and four venues from our selection with checked details.</p>
        <h2>Can you book a restaurant for Sunday lunch?</h2>
        <p>Yes, but not everywhere. <Link href="/en/lieux/le-bolero" className={lien}>Le Boléro</Link>, in Versoix, opens on Sundays only for full private hire: ideal for a christening where the family has the place to itself. On weekdays and Saturdays it hosts lunches until 4.30 pm. <Link href="/en/lieux/fresha" className={lien}>Fresha</Link>, in Plan-les-Ouates, is open every day from 8 am, with timings adjustable on request.</p>
        <h2>Seated meal or buffet?</h2>
        <p>With children, a buffet often wins: everyone helps themselves at their own pace. Le Boléro offers buffets (antipasti, burrata, grilled meats, risotto, homemade desserts), Fresha a walking buffet on the terrace. For a more classic seated lunch, <Link href="/en/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link> offers a group menu from 16 guests.</p>
        <h2>A venue that suits every diet?</h2>
        <p><Link href="/en/lieux/creperie-du-molard" className={lien}>Crêperie du Molard</Link> has vegetarian, vegan and halal options, and its 100% buckwheat galettes are gluten-free. And the homemade salted butter caramel crêpes win the kids over.</p>
        <h2>How far ahead should you book?</h2>
        <p>As soon as the ceremony date is set. Give the number of adults and children, when the ceremony ends and a budget per person: venues reply with a tailored offer.</p>
        <p>Send your <Link href="/en/demande" className={lien}>request</Link>: it&apos;s free and without commitment.</p>
      </>
    ),
  },
  "ou-feter-ses-fiancailles-a-geneve": {
    titre: "Where to celebrate an engagement in Geneva? 3 venues to book",
    resume: "An intimate dinner or a big party to share the news: where to celebrate an engagement in Geneva, and how to plan it? Our answers and three checked venues.",
    alts: {
      "/lieux/les-trois-verres/bar.jpg": "The bar and chandeliers at Les Trois Verres",
      "/lieux/les-trois-verres/oeufs-truffe.jpg": "Truffle grated over fried eggs at Les Trois Verres",
      "/lieux/le-bolero/salle-2.jpg": "High tables in front of the bay windows at Le Bol\u00e9ro",
      "/lieux/fresha/salle-banquettes.jpg": "Blue velvet banquettes and a green wall at Fresha",
    },
    faq: [
      { q: "Can you celebrate an engagement in a restaurant without booking all of it?", r: "Yes. Depending on the number of guests, a space or a long table is often enough." },
      { q: "Can we choose the wines?", r: "Yes, venues include their drinks options with the offer. At Les Trois Verres, the cellar has over 240 wines." },
      { q: "Does the request commit us to anything?", r: "No, it's free and without commitment: you compare offers before saying yes (a second time)." },
    ],
    contenu: (
      <>
        <p>They said yes. Now you have to tell everyone, ideally around a lovely table. Here are the questions people ask, and three venues from our selection with checked details.</p>
        <h2>Where to host an elegant engagement dinner?</h2>
        <p><Link href="/en/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link>, in Plainpalais, is the setting for a toast: exposed stone, Murano glass chandeliers and a cellar of over 240 wines from Italy, Switzerland and France. Seated lunch or dinner from 16 guests, or standing drinks.</p>
        <h2>And for a big party with both families?</h2>
        <p><Link href="/en/lieux/le-bolero" className={lien}>Le Boléro</Link>, in Versoix, can be booked in part or in full, with four settings including a terrace planted with citrus trees. Its showpieces (oyster bar, pasta in a wheel of parmesan) give the night a festive feel. <Link href="/en/lieux/fresha" className={lien}>Fresha</Link>, in Plan-les-Ouates, has a private lounge for a seated dinner and a big room for drinks with a dance floor.</p>
        <h2>How do you make a surprise announcement?</h2>
        <p>Say so in your request: venues are used to speeches and surprises. Tick the mic, decorations or photographer in the form, and say when the announcement will happen.</p>
        <h2>How far ahead should you book?</h2>
        <p>A few weeks if possible, especially for a weekend. Give a rough guest count and budget per person.</p>
        <p>Send your <Link href="/en/demande" className={lien}>request</Link>: it&apos;s free and without commitment.</p>
      </>
    ),
  },
  "coup-de-coeur-les-trois-verres": {
    titre: "Pick of the week: why we love Les Trois Verres",
    resume: "Murano chandeliers, a 240-wine cellar and seasonal Italian food a stone's throw from Victoria Hall: our first pick of the week is Les Trois Verres.",
    alts: {
      "/lieux/les-trois-verres/salle.jpg": "The dining room at Les Trois Verres, chandelier, stone walls and a large mural",
      "/lieux/les-trois-verres/oeufs-truffe.jpg": "Truffle grated over fried eggs at Les Trois Verres",
      "/lieux/les-trois-verres/bar.jpg": "The bar and chandeliers at Les Trois Verres",
      "/lieux/les-trois-verres/dessert.jpg": "Chocolate fondant, cream and cherries at Les Trois Verres",
    },
    faq: [
      { q: "Where is Les Trois Verres?", r: "On rue Hornung in Plainpalais, a stone's throw from Victoria Hall, between the banking district and the theatres." },
      { q: "Can you book Les Trois Verres for a birthday?", r: "Yes: a group meal from 16 guests, with birthday cake possible, or standing drinks from 20 guests." },
      { q: "How late can you stay?", r: "Monday to Wednesday until midnight, Thursday until 1 am, Friday and Saturday until 2 am." },
    ],
    contenu: (
      <>
        <p>Every Monday, we introduce a venue from our selection that we&apos;d book in a heartbeat. To kick things off, we head to Plainpalais and <Link href="/en/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link>.</p>
        <h2>What makes Les Trois Verres so special?</h2>
        <p>On rue Hornung, between the banking district and the theatres, the setting makes an impression: exposed stone, parquet floors, tall windows and three Murano glass chandeliers, including a one-off piece with 2,000 hand-blown ornaments. The kind of place where you talk a little more quietly, just to look at the ceiling.</p>
        <h2>What&apos;s on the menu (and in the glass)?</h2>
        <p>Chef Daniele Piccinini cooks seasonal Italian bistro food. As for the glasses, the cellar holds over 240 wines from Italy, Switzerland and France. With a name like that, we&apos;d have been disappointed otherwise.</p>
        <h2>What kind of event is it good for?</h2>
        <p>A birthday that deserves a beautiful setting, a team dinner, an engagement dinner: Les Trois Verres offers a group meal from 16 guests (3, 4 or 5 courses, birthday cake possible) or standing drinks from 20 guests, with or without a dance floor. A terrace is open all year, and on Fridays and Saturdays you can stay until 2 am.</p>
        <p>Fancy celebrating something there? See <Link href="/en/lieux/les-trois-verres" className={lien}>the Les Trois Verres page</Link> and ask for an offer.</p>
      </>
    ),
  },
  "coup-de-coeur-fresha": {
    titre: "Pick of the week: why we love Fresha",
    resume: "Pizzeria, bar, coffee shop, two terraces and six spaces to book in Plan-les-Ouates: this week, our pick is Fresha, made for team dinners and big parties.",
    alts: {
      "/lieux/fresha/salle.jpg": "Fresha's big bright dining room, tables set and bay windows",
      "/lieux/fresha/salle-banquettes.jpg": "Blue velvet benches and a green wall at Fresha",
      "/lieux/fresha/tables.jpg": "Long tables set in the dining room at Fresha",
      "/lieux/fresha/banquettes.jpg": "Bench seating, stone wall and green wall at Fresha",
    },
    faq: [
      { q: "Where is Fresha?", r: "On route de Saint-Julien in Plan-les-Ouates, south of Geneva. Handy for local teams and for guests coming by car." },
      { q: "Can you book just part of Fresha?", r: "Yes: the six spaces (dining room, lounge, bar, coffee shop and two terraces) can be booked together or separately, from 20 guests." },
      { q: "How many guests can Fresha host?", r: "From 20 guests in the lounge up to 550 when you book the whole venue, terraces included." },
      { q: "What kind of events can you hold there?", r: "Company dinners, meetings in the lounge, drinks at the bar, birthdays with a dance floor, walking buffets on the terrace. An events team takes care of the organisation." },
    ],
    contenu: (
      <>
        <p>Every Monday, we introduce a venue from our selection that we&apos;d book in a heartbeat. This week, we head south of Geneva to Plan-les-Ouates and <Link href="/en/lieux/fresha" className={lien}>Fresha</Link>.</p>
        <h2>What makes Fresha different?</h2>
        <p>Fresha isn&apos;t one restaurant, it&apos;s more like five in one: a restaurant, a pizzeria, a bar, a healthy counter and a coffee shop, under one roof and with two terraces. The dining room is big and bright, with bay windows, blue velvet benches and a green wall. You come in for a coffee and leave after the last drink.</p>
        <h2>Why is it handy for an event?</h2>
        <p>Because everything can be split up. The private lounge hosts a meeting or a seated dinner, the bar and lounge corner do drinks, the big terrace suits a walking buffet and the dining room turns into a party with a dance floor. The six spaces can be booked together or separately, from 20 guests and up to 550 for the whole venue.</p>
        <h2>What&apos;s on the menu?</h2>
        <p>Italian food, pizzas, and group menus designed for events: a 3, 4 or 5-course meal from 15 guests, or standing drinks with savoury and sweet bites from 20 guests. The events team handles the rest, from set-up to entertainment.</p>
        <h2>What occasion is it good for?</h2>
        <p>The January team dinner (the one you couldn&apos;t fit in before the holidays), a birthday with lots of guests, a hen party that starts at the bar and ends on the dance floor. Fresha is open every day from 8 am to midnight, and hours can be adapted on request.</p>
        <p>Fancy organising something there? See <Link href="/en/lieux/fresha" className={lien}>the Fresha page</Link> and ask for an offer.</p>
      </>
    ),
  },
  "coup-de-coeur-le-bolero": {
    titre: "Pick of the week: why we love Le Boléro",
    resume: "Four settings, a terrace planted with citrus trees and oyster bar or parmesan wheel showpieces in Versoix: this week, our pick is Le Boléro.",
    alts: {
      "/lieux/le-bolero/salle.jpg": "The dining room at Le Boléro, tall tables, pendant lights and flowers",
      "/lieux/le-bolero/bruschetta.jpg": "Board of tomato, burrata and pesto bruschetta at Le Boléro",
      "/lieux/le-bolero/calamars.jpg": "Fried squid, panisse and a glass of white at Le Boléro",
      "/lieux/le-bolero/houmous.jpg": "Hummus and toasted bread crisps at Le Boléro",
    },
    faq: [
      { q: "Where is Le Boléro?", r: "In Versoix, on the shores of Lake Geneva, fifteen minutes from Geneva. You can get there by train (CFF and Léman Express), and there is a large underground car park." },
      { q: "Can you book just part of Le Boléro?", r: "Yes: the restaurant can be booked in part or in full, with four spaces (Musica, Dolce Vita, Mangia bene and the Solaire terrace)." },
      { q: "How many guests can Le Boléro host?", r: "Up to 90 seated, 200 for standing drinks and 300 on the terrace." },
      { q: "Can you book Le Boléro on a Sunday?", r: "Yes, but only for a full private booking. Monday to Saturday, it's possible at lunch or in the evening, until 2 am." },
    ],
    contenu: (
      <>
        <p>Every Monday, we introduce a venue from our selection that we&apos;d book in a heartbeat. This week, we follow the lake to Versoix and <Link href="/en/lieux/le-bolero" className={lien}>Le Boléro</Link>.</p>
        <h2>What makes Le Boléro so likeable?</h2>
        <p>It&apos;s a warm Mediterranean bistro, with tall tables, pendant lights and flowers, the kind of place where you always order &quot;one more board&quot;. Above all, it has four settings under one roof: the Musica space with its wine barrels, the Dolce Vita space with its high tables, the designer Mangia bene room and the Solaire terrace, planted with citrus trees.</p>
        <h2>What&apos;s on the menu?</h2>
        <p>Generous Mediterranean food: burrata bruschetta, fried squid, hummus, and party menus designed for groups. The real bonus is the showpieces: an oyster bar, Iberian ham carving or pasta tossed in a wheel of parmesan. Enough to keep busy the guests who didn&apos;t dare talk to anyone.</p>
        <h2>What kind of event is it good for?</h2>
        <p>A January team dinner, a big birthday, a hen or stag party that starts with drinks and ends late: Le Boléro hosts up to 90 seated, 200 for standing drinks and 300 on the terrace. It can be booked in part or in full, at lunch (until 4:30 pm) or in the evening (until 2 am), and on Sundays for a full private booking.</p>
        <h2>And getting there?</h2>
        <p>Versoix is fifteen minutes from Geneva, with the train (CFF and Léman Express) and a large underground car park. Nobody will have an excuse for being late.</p>
        <p>Fancy celebrating something there? See <Link href="/en/lieux/le-bolero" className={lien}>the Le Boléro page</Link> and ask for an offer.</p>
      </>
    ),
  },
};
