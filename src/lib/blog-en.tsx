import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Version anglaise des articles et de l'agenda (site en /en, 9 déc. 2026).
 * Clé = slug de l'article dans blog.tsx. Les visuels restent les mêmes (affiches en français).
 * `alts` : textes alternatifs anglais, par chemin d'image.
 */
export type ArticleEn = {
  titre: string;
  resume: string;
  contenu: ReactNode;
  alts: Record<string, string>;
  faq?: { q: string; r: string }[];
};

const lien = "font-semibold text-brun underline decoration-or decoration-2 underline-offset-4 hover:text-or";

export const ARTICLES_EN: Record<string, ArticleEn> = {
  "art-village-peinture-fluo-geneve": {
    titre: "Art Village: neon painting under black light in Geneva",
    resume:
      "Black light and neon paint: Art Village in Pâquis gets people who can't draw painting. Ideal for a hen party, a birthday or a team outing.",
    alts: {
      "/blog/art-village/atelier-lumiere-noire.jpg": "The Art Village studio under black light: people at their easels, neon canvases on the walls and neon smileys",
      "/blog/art-village/toile-tournesol.jpg": "A participant paints a neon sunflower on her canvas under UV light",
      "/blog/art-village/chevalets.jpg": "Canvases on easels glowing neon green in the dark",
      "/blog/art-village/neon-donut.jpg": "A doughnut-shaped neon sign above a canvas in progress at Art Village",
    },
    contenu: (
      <>
        <p>
          Haven&apos;t held a paintbrush since primary school? Perfect, you&apos;re exactly who
          they&apos;re after. <strong>Art Village</strong> opened in early December at 8 rue du Léman, in
          Pâquis: a painting studio where the lights go off, the neons go on and you paint with
          fluorescent colours under black light. The result: canvases that glow in the dark, and people who
          &quot;can&apos;t draw&quot; at 7 pm looking for a spot on the wall at 9.30 pm.
        </p>
        <h2>How a session works</h2>
        <p>
          A host guides you step by step, from the first brushstroke to the last touch of neon. Canvas,
          paint, brushes and apron are provided, and no experience is needed. Allow 2 to 2.5 hours
          depending on the painting of the day, and you leave with your canvas under your arm. Just wear
          clothes that won&apos;t mind a little splash.
        </p>
        <h2>With friends, as a couple or as a team</h2>
        <p>
          Sessions run every week and you book your spot online. Art Village can also be booked
          privately for a tailor-made event: pick one of the studio&apos;s paintings, or dream up a
          one-off piece with the team.
        </p>
        <ul>
          <li>
            <strong>Hen and stag parties:</strong> a change from karaoke, with glowing photos for the
            story. See our ideas for a{" "}
            <Link href="/en/occasions/evjf-evg" className={lien}>hen or stag party in Geneva</Link>.
          </li>
          <li>
            <strong>Birthdays</strong>, for adults and kids: everyone takes home a souvenir for the wall.
            More ideas on our <Link href="/en/occasions/anniversaire" className={lien}>birthday</Link> page.
          </li>
          <li>
            <strong>Team building:</strong> a meeting under black light, zero PowerPoint. A great opener
            for a <Link href="/en/occasions/repas-entreprise" className={lien}>company dinner</Link>.
          </li>
          <li>
            <strong>Date night:</strong> skip dinner-and-a-movie, paint together instead.
          </li>
        </ul>
        <h2>The bonus: the concept store</h2>
        <p>
          On site, a small concept store sells stationery, mugs and gift ideas. Handy if there&apos;s still
          a Christmas present on your list.
        </p>
        <h2>Practical info</h2>
        <p>
          Art Village, rue du Léman 8, 1201 Geneva (Pâquis). Book sessions and private events on{" "}
          <a href="https://www.artvillage.ch/en/" className={lien} target="_blank" rel="noopener">
            artvillage.ch
          </a>{" "}
          or at contact@artvillage.ch. Want dinner after the painting?{" "}
          <Link href="/en/lieux" className={lien}>Find a venue to book</Link> for the rest of the evening.
        </p>
      </>
    ),
    faq: [
      {
        q: "Do I need to know how to draw to join an Art Village session?",
        r: "No. A host guides you step by step, no experience needed.",
      },
      {
        q: "How long does a neon painting session last?",
        r: "Between 2 and 2.5 hours depending on the painting. The length is shown when you book.",
      },
      {
        q: "Can Art Village be booked for a hen party, a birthday or team building?",
        r: "Yes. The studio can be booked privately for birthdays (adults and kids), hen and stag parties, company events and any other occasion, with a painting of your choice or a tailor-made piece.",
      },
      {
        q: "Where is Art Village in Geneva?",
        r: "Rue du Léman 8, 1201 Geneva, in the Pâquis district.",
      },
      {
        q: "What should I bring?",
        r: "Nothing: canvas, paint, brushes and apron are provided. Wear clothes that can get a little messy, and arrive 15 minutes before the start.",
      },
    ],
  },
  "repas-fin-annee-geneve-4-lieux": {
    titre: "Christmas party: 4 venues to book in Geneva",
    resume:
      "A big dining room, a wine cellar, a citrus-tree terrace or Breton galettes: four venues in and around Geneva for your team dinner or end-of-year party.",
    alts: {
      "/lieux/les-trois-verres/salle.jpg": "The dining room at Les Trois Verres, chandelier, stone walls and a large mural",
      "/lieux/fresha/tables.jpg": "Long tables set in the dining room at Fresha",
      "/lieux/le-bolero/salle.jpg": "The dining room at Le Boléro, high tables, pendant lights and flowers",
      "/lieux/creperie-du-molard/salle.jpg": "The dining room at Crêperie du Molard, leather banquette and large windows",
    },
    contenu: (
      <>
        <p>
          December is here, and with it the dreaded question: &quot;Who&apos;s sorting out the Christmas
          party?&quot;. If it&apos;s you, good news: here are four venues from our selection that you can
          book for a team dinner, drinks or a proper party. Their details have been checked with each venue.
        </p>
        <h2>Fresha, for big teams (Plan-les-Ouates)</h2>
        <p>
          A restaurant, pizzeria, bar, coffee shop and two terraces under one roof:{" "}
          <Link href="/en/lieux/fresha" className={lien}>Fresha</Link> can be booked space by space or as a
          whole, from 20 guests. A private lounge for a meeting before dinner, a big room for a seated meal or
          drinks with a dance floor, and an events team that takes care of the set-up.
        </p>
        <h2>Les Trois Verres, for wine lovers (Plainpalais)</h2>
        <p>
          A chic Italian bistro a stone&apos;s throw from Victoria Hall, Murano glass chandeliers and a
          cellar of over 240 wines. <Link href="/en/lieux/les-trois-verres" className={lien}>Les Trois Verres</Link>{" "}
          offers seated lunches or dinners from 16 guests, or standing drinks with or without a dance floor.
          On Fridays and Saturdays you can stay until 2 am.
        </p>
        <h2>Le Boléro, for a night that goes on (Versoix)</h2>
        <p>
          Four settings, including a terrace planted with citrus trees, and showpieces people talk about: an
          oyster bar, Iberian ham carving, pasta tossed in a wheel of parmesan.{" "}
          <Link href="/en/lieux/le-bolero" className={lien}>Le Boléro</Link> offers standing dinners, festive
          menus, buffets and afterworks. Train access and a big underground car park: nobody has an excuse to
          leave early.
        </p>
        <h2>Crêperie du Molard, for something different (city centre)</h2>
        <p>
          In the heart of the old town shopping streets,{" "}
          <Link href="/en/lieux/creperie-du-molard" className={lien}>Crêperie du Molard</Link> serves 100%
          buckwheat, gluten-free galettes and Breton cider. A group menu from 20 guests (galette, crêpe and a
          drink), with vegetarian, vegan and halal options. Ideal for a team that doesn&apos;t all eat the same thing.
        </p>
        <h2>Our tips for booking in December</h2>
        <ul>
          <li>Send your request as soon as possible: December is the busiest month of the year.</li>
          <li>Give several possible dates; a weekday lunch is often easier than a Friday night.</li>
          <li>State a budget per person and any dietary needs from the start.</li>
          <li>No room in December? A new-year dinner in January has its fans too.</li>
        </ul>
        <p>
          One form is all it takes: tell us about your event on our{" "}
          <Link href="/en/occasions/repas-entreprise" className={lien}>company dinner</Link> page and available
          venues reply with an offer.
        </p>
      </>
    ),
  },
  "fouad-traiteur-fetes": {
    titre: "Fouad cooks, you take the compliments",
    resume:
      "A festive dinner at home or at the office, without spending the evening in the kitchen? Fouad Traiteur's Lebanese buffet is coming to dinner. We won't tell a soul.",
    alts: {
      "/blog/fouad-traiteur/buffet-traiteur.jpg": "Fouad Traiteur's buffet: manakish and fatayer fresh out of the oven",
      "/blog/fouad-traiteur/assiette-mezze.jpg": "A Fouad Traiteur plate: hummus, moutabal, falafel, fatayer and tabbouleh",
      "/blog/fouad-traiteur/falafels.jpg": "A tray of golden falafel",
      "/blog/fouad-traiteur/fatayers.jpg": "Warm fatayer on the board",
      "/blog/fouad-traiteur/feuilles-de-vigne.jpg": "Stuffed vine leaves",
      "/blog/fouad-traiteur/taboule.jpg": "Tabbouleh with fresh parsley",
      "/blog/fouad-traiteur/chawarma.jpg": "Shawarma plate with hummus and salad",
      "/blog/fouad-traiteur/compliments.jpg": "Poster: we cook, you take the compliments (in French)",
      "/blog/fouad-traiteur/mezze.jpg": "Kibbeh, falafel, fatayer and baklava from Fouad Traiteur",
      "/blog/fouad-traiteur/fetes.jpg": "Poster: for the holidays, think of Fouad's catering service (in French)",
    },
    contenu: (
      <>
        <p>
          Fifteen people coming over on the 23rd and the only recipe you trust is buttered pasta?
          Breathe. Fouad Traiteur prepares a full Lebanese buffet: all you have to do is set the table
          and graciously accept the compliments. We won&apos;t tell anyone you didn&apos;t make the
          falafel yourself.
        </p>
        <h2>What lands on the table</h2>
        <ul>
          <li>Hummus, moutabal and tabbouleh, the must-haves</li>
          <li>Crispy falafel and kibbeh</li>
          <li>Shawarma and grilled meats</li>
          <li>Piping-hot fatayer and stuffed vine leaves</li>
          <li>Baklava to finish on a sweet note</li>
        </ul>
        <h2>Made for the holidays</h2>
        <p>
          End-of-year team dinner, New Year&apos;s Eve with friends, a Christmas drinks party that
          refuses to end: a sharing buffet keeps everyone happy, and nobody gets stuck in the kitchen.
          The best present you can give yourself this year.
        </p>
        <h2>Practical info</h2>
        <p>Fouad Traiteur, chemin Bizot 4, 1208 Geneva. Orders on 022 346 36 60.</p>
        <p>
          And if you&apos;d rather party somewhere other than your living room,{" "}
          <Link href="/en/lieux" className={lien}>find a venue to book</Link>.
        </p>
      </>
    ),
  },
  "wynwood-soiree-pull-moche": {
    titre: "Is your Christmas jumper hideous? The Wynwood wants you",
    resume:
      "Saturday 26 December, from 4 pm to 2 am, the Wynwood throws its ugly jumper party. Bring your worst Christmas jumper, the bar takes care of the shot.",
    alts: {
      "/lieux/wynwood/bar.jpg": "The Wynwood's bar, neon lights and bottles",
      "/blog/wynwood-pull-moche/affiche.jpg": "Poster for the ugly jumper party at the Wynwood, Saturday 26 December 2026, 4 pm to 2 am, rue Dancet 17",
      "/lieux/wynwood/cocktail.jpg": "House cocktail with flowers and citrus at the Wynwood",
    },
    contenu: (
      <>
        <p>
          The itchy one, the one with the flashing reindeer, the one your auntie knitted you in 2009:
          this is its big night. On Saturday 26 December, the{" "}
          <Link href="/en/lieux/wynwood" className={lien}>Wynwood</Link> is throwing an ugly jumper
          party. The rule is simple: the uglier your jumper, the warmer the welcome.
        </p>
        <h2>The deal</h2>
        <p>
          Bring your worst Christmas jumper and the Wynwood takes care of the shot. For the rest of the
          night, it&apos;s the bar&apos;s house cocktails, from 4 pm until 2 am. Just what you need to
          digest the Yule log from the 25th.
        </p>
        <h2>Practical info</h2>
        <p>
          Saturday 26 December, 4 pm to 2 am. Wynwood, rue Dancet 17, 1201 Geneva. Booking
          recommended.
        </p>
        <p>
          And if you want the bar all to yourselves, the{" "}
          <Link href="/en/lieux/wynwood" className={lien}>Wynwood&apos;s private lounge</Link> can be
          booked.
        </p>
      </>
    ),
  },
  "bolero-ouvert-le-samedi": {
    titre: "Le Boléro opens on Saturdays (but not for long)",
    resume:
      "As a one-off, Le Boléro opens on three Saturdays in December: Christmas cocktails, DJs and Mediterranean tapas from 5 pm to midnight.",
    alts: {
      "/lieux/le-bolero/salle.jpg": "Le Boléro's dining room, long high tables, pendant lights and flowers",
      "/blog/bolero-samedis/christmas-eve.jpg": "Christmas Eve at Le Boléro poster, Saturdays 5, 12 and 19 December 2026, 5 pm to midnight",
      "/blog/bolero-samedis/programme.jpg": "Programme: signature Christmas cocktails, lounge DJ then funk, disco and house, tapas to share",
      "/blog/bolero-samedis/infos.jpg": "5 pm to midnight, chemin Jean-Baptiste Vandelle 8, Versoix",
    },
    contenu: (
      <>
        <p>
          Usually, <Link href="/en/lieux/le-bolero" className={lien}>Le Boléro</Link> takes Saturdays off.
          Not in December: to end the year with a bang, it&apos;s opening on Saturday 5, 12 and 19
          December, from 5 pm to midnight. The first one has been and gone, two to go.
        </p>
        <h2>Christmas Eve at Le Boléro</h2>
        <ul>
          <li><strong>At the bar:</strong> signature Christmas cocktails and the great classics.</li>
          <li><strong>On the decks:</strong> a lounge DJ from 5 pm, then funk, disco and house from 8 pm.</li>
          <li><strong>At the table:</strong> a short menu of Mediterranean tapas, made for sharing.</li>
        </ul>
        <p>An after-work drink, a dance floor later on. Who are you bringing?</p>
        <h2>Practical info</h2>
        <p>
          Saturday 12 and 19 December, 5 pm to midnight. Chemin Jean-Baptiste Vandelle 8, 1290 Versoix.
          Bookings on 022 755 16 54.
        </p>
      </>
    ),
  },
  "ciro-trattoria-ouvre-son-cafe": {
    titre: "Ciro Trattoria opens a café (and its ciabatte will get people talking)",
    resume: "New at Ciro Trattoria in Geneva: a café and a grab-and-go menu, to take away or eat in. The star of the show is the ciabatta.",
    alts: {
      "/blog/ciro-cafe/ciabatte-trio.jpg": "Three filled ciabatte on metal trays, wooden table",
      "/blog/ciro-cafe/ciabatta-vin-rouge.jpg": "A filled ciabatta and a glass of red wine at Ciro Trattoria",
      "/blog/ciro-cafe/ciabatta.jpg": "Ciabatta cut in half, rocket and melting filling",
    },
    contenu: (
      <>
        <p>
          We knew <Link href="/en/lieux/ciro-trattoria" className={lien}>Ciro Trattoria</Link> for its
          big tables and fresh pasta. Here&apos;s the express version: the trattoria is opening a café,
          with a new grab-and-go menu. Light bites and snacks, enough for a proper break without
          spending the whole afternoon on it.
        </p>
        <h2>The big news: ciabatte</h2>
        <p>
          Crunchy outside, soft inside, generously filled: the ciabatta is the star of the new menu.
          On your own or to share, with a glass of red if the mood takes you.
        </p>
      </>
    ),
  },
};

/** Textes anglais de l'agenda, par slug d'article (ou slug du lieu si la soirée n'a pas d'article). */
export const EVENEMENTS_EN: Record<string, { titre: string; horaire: string; resume: string; alt: string }> = {
  "wynwood-soiree-pull-moche": {
    titre: "Ugly jumper party at the Wynwood",
    horaire: "4 pm to 2 am",
    resume: "Bring your worst Christmas jumper, the bar takes care of the shot. Booking recommended.",
    alt: "Poster for the ugly jumper party at the Wynwood",
  },
  "l-odeon": {
    titre: "Christmas menu at L'Odéon",
    horaire: "7.30 pm, by reservation",
    resume: "Tarama, seafood platter, Rossini-style poultry, baked Alaska.",
    alt: "L'Odéon's dining room set for dinner",
  },
  "bolero-ouvert-le-samedi": {
    titre: "Christmas Eve at Le Boléro",
    horaire: "5 pm to midnight",
    resume: "Christmas cocktails, a lounge DJ then funk, disco and house, tapas to share.",
    alt: "Christmas Eve at Le Boléro poster",
  },
  "le-patio": {
    titre: "Le Patio's Christmas party and fine wines",
    horaire: "from 7 pm",
    resume: "A seven-course Christmas menu, DJ Dolce Vita, your finest bottle to share.",
    alt: "Le Patio's Christmas party poster",
  },
};
