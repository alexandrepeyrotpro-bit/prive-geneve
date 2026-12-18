import type { Metadata } from "next";
import { CompteurApparitions } from "@/components/Compteur";
import { VenueCard } from "@/components/VenueCard";
import Link from "next/link";
import Form from "next/form";
import { localiser, type Venue } from "@/lib/venues";
import { ZONES, occasionLabel } from "@/lib/occasions";
import { Suspense } from "react";
import { CUISINES, VENUES, ZONE_LIEU, aSallePrivee, estALaUne, libelleCuisine, lieuxALaUneDabord } from "@/lib/venues";
import { getLangue } from "@/lib/langue";
import { alternates, lien, tr, type Langue } from "@/lib/i18n";
import { JsonLd, listeLieux, openGraph } from "@/lib/seo";
import { PAGES_OCCASIONS, textePageOccasion } from "@/lib/pages-occasions";

export async function generateMetadata(): Promise<Metadata> {
  const langue = await getLangue();
  return {
    title: tr(langue, "Lieux à privatiser à Genève", "Venues to book for private events in Geneva"),
    description: tr(
      langue,
      "Restaurants, brasseries et bars à privatiser à Genève : salles privées, terrasses, lieux pour anniversaires, repas d'entreprise et EVJF. Décrivez votre événement.",
      "Restaurants, brasseries and bars to book in Geneva: private rooms, terraces and venues for birthdays, team dinners and hen or stag parties.",
    ),
    alternates: alternates(langue, "/lieux"),
    openGraph: openGraph(langue, "/lieux"),
  };
}

const pastille =
  "rounded-full border-2 border-brun px-4 py-2 text-[14px] font-semibold transition-colors";
const pastilleActive = `${pastille} bg-brun text-creme`;
const pastilleInactive = `${pastille} bg-creme text-brun hover:bg-sable`;

/** Texte sans accents ni majuscules, pour une recherche tolérante (« chaumiere » trouve « Chaumière »). */
function normaliser(t: string) {
  return t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

/** Recherche sur le site (finitions UX, 12 déc. 2026) : nom, quartier, type, cuisine, occasions, description, FR et EN. */
function correspond(v: Venue, recherche: string) {
  const mots = normaliser(recherche).split(/\s+/).filter(Boolean);
  if (mots.length === 0) return true;
  const en = localiser(v, "en");
  const botte = normaliser(
    [
      v.nom,
      v.quartier,
      v.type,
      en.type,
      libelleCuisine(v.cuisine) ?? "",
      libelleCuisine(v.cuisine, "en") ?? "",
      v.accroche,
      v.description,
      en.description,
      ...v.occasions.flatMap((o) => [occasionLabel(o) ?? "", occasionLabel(o, "en") ?? ""]),
    ].join(" "),
  );
  return mots.every((m) => botte.includes(m));
}

function Grille({ lieux, langue }: { lieux: typeof VENUES; langue: Langue }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
      {lieuxALaUneDabord(lieux).map((v) => (
        <li key={v.slug}>
          <VenueCard venue={v} coeur={estALaUne(v)} langue={langue} />
        </li>
      ))}
    </ul>
  );
}

async function LieuxFiltres({
  searchParams,
  langue,
}: Pick<PageProps<"/[lang]/lieux">, "searchParams"> & { langue: Langue }) {
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const { cuisine: brut, q: brutQ, salle: brutSalle, zone: brutZone } = await searchParams;
  /** Filtre « Centre-ville / Excentré » (15 déc. 2026) : ?zone=centre-ville ou ?zone=excentre. */
  const zone = ZONES.find((z) => z.value === brutZone)?.value;
  /** Filtre « Salle privée » (14 déc. 2026) : ?salle=privee, cumulable avec la cuisine et la recherche. */
  const sallePrivee = brutSalle === "privee";
  const cuisine =
    typeof brut === "string" && libelleCuisine(brut) ? brut : undefined;
  const recherche = typeof brutQ === "string" ? brutQ.trim().slice(0, 80) : "";
  const lieux = VENUES.filter(
    (v) => (!cuisine || v.cuisine === cuisine) && (!sallePrivee || aSallePrivee(v)) &&
      (!zone || ZONE_LIEU[v.slug] === zone) && correspond(v, recherche),
  );
  /** Lien d'un filtre de cuisine qui garde la recherche en cours. */
  const lienCuisine = (c?: string, salle = sallePrivee, z: string | undefined = zone) => {
    const p = new URLSearchParams();
    if (c) p.set("cuisine", c);
    if (salle) p.set("salle", "privee");
    if (z) p.set("zone", z);
    if (recherche) p.set("q", recherche);
    const qs = p.toString();
    return lien(langue, `/lieux${qs ? `?${qs}` : ""}`);
  };
  // On ne propose que les cuisines représentées dans la sélection.
  const cuisines = CUISINES.filter((c) =>
    VENUES.some((v) => v.cuisine === c.slug),
  );

  return (
    <>
      <Form action={lien(langue, "/lieux")} scroll={false} role="search" className="flex w-full max-w-[560px] items-center gap-2 rounded-[28px] bg-black/25 p-1.5 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.9)] focus-within:bg-black/35">
        <label htmlFor="recherche-lieux" className="sr-only">
          {t("Rechercher un lieu", "Search venues")}
        </label>
        <svg viewBox="0 0 24 24" className="ml-3 size-5 shrink-0 text-texte-doux" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <input
          id="recherche-lieux"
          type="search"
          name="q"
          defaultValue={recherche}
          maxLength={80}
          placeholder={t("Un nom, un quartier, « pizza », « terrasse »…", "A name, a neighbourhood, “pizza”, “terrace”…")}
          className="min-w-0 flex-1 bg-transparent py-2 text-[16px] text-brun outline-none placeholder:text-texte-doux/80"
        />
        {cuisine ? <input type="hidden" name="cuisine" value={cuisine} /> : null}
        {sallePrivee ? <input type="hidden" name="salle" value="privee" /> : null}
        {zone ? <input type="hidden" name="zone" value={zone} /> : null}
        <button type="submit" className="shrink-0 rounded-[24px] bg-creme px-5 py-2.5 text-[14px] font-semibold text-brun hover:bg-sable bouton-pop">
          {t("Rechercher", "Search")}
        </button>
      </Form>

      <nav
        aria-label={t("Filtrer par type de cuisine", "Filter by type of cuisine")}
        className="flex flex-col gap-3"
      >
        <span className="text-[13px] font-semibold text-etiquette">
          {t("Type de cuisine", "Type of cuisine")}
        </span>
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href={lienCuisine()}
              scroll={false}
              aria-current={cuisine ? undefined : "page"}
              className={cuisine ? pastilleInactive : pastilleActive}
            >
              {t("Toutes", "All")}
            </Link>
          </li>
          {cuisines.map((c) => (
            <li key={c.slug}>
              <Link
                href={lienCuisine(c.slug)}
                scroll={false}
                aria-current={cuisine === c.slug ? "page" : undefined}
                className={
                  cuisine === c.slug ? pastilleActive : pastilleInactive
                }
              >
                {langue === "en" ? c.en : c.label}
              </Link>
            </li>
          ))}
        </ul>
        <span className="mt-2 text-[13px] font-semibold text-etiquette">{t("Espace", "Space")}</span>
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href={lienCuisine(cuisine, !sallePrivee)}
              scroll={false}
              aria-pressed={sallePrivee}
              className={sallePrivee ? pastilleActive : pastilleInactive}
            >
              {sallePrivee ? "✓ " : ""}
              {t("Salle privée", "Private room")}
            </Link>
          </li>
        </ul>
        <span className="mt-2 text-[13px] font-semibold text-etiquette">{t("Localisation", "Location")}</span>
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href={lienCuisine(cuisine, sallePrivee, undefined)}
              scroll={false}
              aria-current={zone ? undefined : "page"}
              className={zone ? pastilleInactive : pastilleActive}
            >
              {t("Partout", "Anywhere")}
            </Link>
          </li>
          {ZONES.map((z) => (
            <li key={z.value}>
              <Link
                href={lienCuisine(cuisine, sallePrivee, z.value)}
                scroll={false}
                aria-current={zone === z.value ? "page" : undefined}
                className={zone === z.value ? pastilleActive : pastilleInactive}
              >
                {langue === "en" ? z.en : z.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-texte-doux" aria-live="polite">
          {langue === "en"
            ? `${lieux.length} venue${lieux.length > 1 ? "s" : ""}${cuisine ? ` · ${libelleCuisine(cuisine, "en")}` : ""}${sallePrivee ? " · private room" : ""}${zone ? ` · ${ZONES.find((z) => z.value === zone)?.en.toLowerCase()}` : ""}`
            : `${lieux.length} lieu${lieux.length > 1 ? "x" : ""}${cuisine ? ` · cuisine ${libelleCuisine(cuisine)?.toLowerCase()}` : ""}${sallePrivee ? " · salle privée" : ""}${zone ? ` · ${ZONES.find((z) => z.value === zone)?.label.toLowerCase()}` : ""}`}
          {recherche ? ` · « ${recherche} »` : ""}
          {recherche ? (
            <>
              {" · "}
              <Link href={lienCuisine(cuisine)} scroll={false} className="font-semibold text-brun underline underline-offset-4">
                {t("effacer la recherche", "clear search")}
              </Link>
            </>
          ) : null}
        </p>
      </nav>

      {lieux.length > 0 ? (
        <>
          <CompteurApparitions
            lieux={lieux.map((v) => v.slug)}
            criteres={cuisine || recherche || sallePrivee || zone ? `${cuisine ?? ""}|${recherche.toLowerCase()}${sallePrivee ? "|salle-privee" : ""}${zone ? `|${zone}` : ""}` : ""}
          />
          <Grille lieux={lieux} langue={langue} />
        </>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-[24px] bg-black/25 p-8">
          <p className="text-[18px] font-semibold text-brun">
            {t("Aucun lieu ne correspond… pour l'instant.", "No venue matches… yet.")}
          </p>
          <p className="max-w-[560px] text-[15px] text-texte-doux">
            {t(
              "Décrivez-nous votre événement : nous cherchons pour vous, y compris hors de notre sélection.",
              "Tell us about your event: we'll look for you, even beyond our selection.",
            )}
          </p>
          <Link href={lien(langue, "/demande?source=recherche-vide")} className="rounded-[24px] bg-creme px-5 py-3 text-[14px] font-semibold text-brun bouton-pop">
            {t("Demander un devis", "Get a quote")}
          </Link>
        </div>
      )}
    </>
  );
}

export default async function PageLieux({ searchParams }: PageProps<"/[lang]/lieux">) {
  const langue = await getLangue();
  return (
    <section className="bg-creme">
      <JsonLd data={listeLieux(langue, lieuxALaUneDabord(VENUES))} />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-16 sm:px-8 lg:px-[120px] lg:py-20">
        <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">
          {tr(langue, "Les lieux à privatiser à Genève", "Venues to book in Geneva")}
        </h1>
        <p className="max-w-[800px] text-[17px] text-texte-doux">
          {tr(
            langue,
            "On les a testés, photographiés, et parfois on y est restés un peu trop tard.",
            "We've tried them, photographed them, and sometimes stayed a little too late.",
          )}
        </p>
        <nav aria-label={tr(langue, "Par occasion", "By occasion")} className="flex flex-wrap items-center gap-2 text-[14px]">
          <span className="text-[13px] font-semibold text-etiquette">{tr(langue, "Par occasion :", "By occasion:")}</span>
          {PAGES_OCCASIONS.map((o) => (
            <Link key={o.slug} href={lien(langue, `/occasions/${o.slug}`)} className="font-semibold text-brun underline underline-offset-4 hover:no-underline">
              {textePageOccasion(o, langue).court}
            </Link>
          ))}
        </nav>
        <Suspense fallback={<Grille lieux={VENUES} langue={langue} />}>
          <LieuxFiltres searchParams={searchParams} langue={langue} />
        </Suspense>
      </div>
    </section>
  );
}
