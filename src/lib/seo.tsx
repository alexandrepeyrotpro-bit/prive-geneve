import type { Metadata } from "next";
import { SITE_URL } from "./site";
import { MARQUE, EMAIL_CONTACT } from "./marque";
import { lien, tr, type Langue } from "./i18n";
import type { Article, Evenement } from "./blog";
import type { Venue } from "./venues";

/**
 * SEO du site (confié à Claude par Alexandre le 9 déc. 2026) :
 * Open Graph commun à toutes les pages et données structurées schema.org (JSON-LD).
 * Toute nouvelle page ou nouvel article passe par ces fonctions.
 */

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/** Open Graph complet : Next remplace celui du layout dès qu'une page en définit un, on remet donc la base. */
export function openGraph(langue: Langue, chemin: string, extra: Partial<OpenGraph> = {}): OpenGraph {
  return {
    type: "website",
    siteName: MARQUE,
    locale: tr(langue, "fr_CH", "en_GB"),
    alternateLocale: tr(langue, "en_GB", "fr_CH"),
    url: lien(langue, chemin),
    images: [{ url: "/video/banniere-large-poster.jpg", width: 1280, height: 720 }],
    ...extra,
  } as OpenGraph;
}

/** URL absolue d'une page dans une langue. */
export function urlAbsolue(langue: Langue, chemin: string) {
  const c = lien(langue, chemin);
  return `${SITE_URL}${c === "/" ? "/" : c}`;
}

const absolu = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`);

const ID_ORGANISATION = `${SITE_URL}/#organisation`;

const GENEVE = {
  "@type": "PostalAddress",
  addressLocality: "Genève",
  addressRegion: "GE",
  addressCountry: "CH",
};

/** Balise JSON-LD (les « < » sont échappés pour ne jamais fermer la balise script). */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organisation(langue: Langue) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ID_ORGANISATION,
    name: MARQUE,
    alternateName: "Tchin! Tchin!",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon.png`,
    email: EMAIL_CONTACT,
    areaServed: { "@type": "City", name: "Genève" },
    description: tr(
      langue,
      "Plateforme pour réserver un resto, un bar ou un salon privé à Genève, en entier ou en partie : anniversaires, repas d'entreprise, EVJF/EVG.",
      "Platform to book a restaurant, bar or private room in Geneva, whole or in part, for private events: birthdays, team dinners, hen and stag parties.",
    ),
    parentOrganization: { "@type": "Organization", name: "Akesso Agency", url: "https://akessoagency.com/" },
  };
}

export function siteWeb(langue: Langue) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: MARQUE,
    url: urlAbsolue(langue, "/"),
    inLanguage: tr(langue, "fr-CH", "en"),
    publisher: { "@id": ID_ORGANISATION },
  };
}

/** Fil d'Ariane : liste de [nom, chemin]. */
export function filAriane(langue: Langue, etapes: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: etapes.map(([name, chemin], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: urlAbsolue(langue, chemin),
    })),
  };
}

/** Restaurant ou bar. Pas de prix ni de capacité : jamais affichés sur le site. */
export function lieu(langue: Langue, v: Venue, cuisine?: string) {
  const bar = /bar|pub|caf/i.test(v.type) && !/restaurant|brasserie|trattoria|pizzeria/i.test(v.type);
  return {
    "@context": "https://schema.org",
    "@type": bar ? "BarOrPub" : "Restaurant",
    name: v.nom,
    url: urlAbsolue(langue, `/lieux/${v.slug}`),
    description: v.description,
    image: (v.photos ?? []).slice(0, 5).map((p) => absolu(p.src)),
    address: { ...GENEVE, ...(v.quartier && v.quartier !== "Genève" ? { addressLocality: `Genève (${v.quartier})` } : {}) },
    ...(cuisine ? { servesCuisine: cuisine } : {}),
  };
}

export function listeLieux(langue: Langue, venues: Venue[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: venues.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: v.nom,
      url: urlAbsolue(langue, `/lieux/${v.slug}`),
    })),
  };
}

export function articleBlog(langue: Langue, a: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.titre,
    description: a.resume,
    datePublished: a.date,
    dateModified: a.miseAJour ?? a.date,
    inLanguage: tr(langue, "fr-CH", "en"),
    image: [a.couverture, ...(a.visuels ?? [])].slice(0, 5).map((i) => absolu(i.src)),
    mainEntityOfPage: urlAbsolue(langue, `/blog/${a.slug}`),
    author: { "@id": ID_ORGANISATION, "@type": "Organization", name: MARQUE },
    publisher: { "@id": ID_ORGANISATION, "@type": "Organization", name: MARQUE, logo: `${SITE_URL}/icon.png` },
  };
}

/** Décalage horaire de Genève à une date donnée, ex. « +01:00 ». */
function decalageZurich(date: string) {
  const nom = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Zurich", timeZoneName: "longOffset" })
    .formatToParts(new Date(`${date}T12:00:00Z`))
    .find((p) => p.type === "timeZoneName")?.value;
  const m = nom?.match(/GMT([+-]\d{2}:\d{2})/);
  return m ? m[1] : "+01:00";
}

/** Début de soirée : la première heure de l'horaire (« 19 h 30 », « 7.30 pm »), sinon la date seule. */
function debut(date: string, horaire: string) {
  const fr = horaire.match(/(\d{1,2})\s*h\s*(\d{2})?/);
  const en = horaire.match(/(\d{1,2})(?:[.:](\d{2}))?\s*(am|pm)/i);
  let h: number | undefined;
  let min = 0;
  if (fr) {
    h = Number(fr[1]);
    min = Number(fr[2] ?? 0);
  } else if (en) {
    h = (Number(en[1]) % 12) + (en[3].toLowerCase() === "pm" ? 12 : 0);
    min = Number(en[2] ?? 0);
  }
  if (h === undefined) return date;
  const p = (n: number) => String(n).padStart(2, "0");
  return `${date}T${p(h)}:${p(min)}:00${decalageZurich(date)}`;
}

/** Soirée de l'agenda : un Event par date. */
export function evenements(langue: Langue, e: Evenement, nomLieu: string) {
  return e.dates.map((date) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.titre,
    description: e.resume,
    startDate: debut(date, e.horaire),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [absolu(e.visuel.src)],
    url: urlAbsolue(langue, e.article ? `/blog/${e.article}` : "/agenda"),
    inLanguage: tr(langue, "fr-CH", "en"),
    location: { "@type": "Place", name: nomLieu, address: GENEVE },
    organizer: { "@type": "Organization", name: nomLieu },
  }));
}

/** Questions fréquentes affichées sur la page (FAQPage). */
export function faq(questions: { q: string; r: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, r }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: r },
    })),
  };
}
