import type { Metadata } from "next";
import { VenueCard } from "@/components/VenueCard";
import Link from "next/link";
import { Suspense } from "react";
import { CUISINES, VENUES, estALaUne, libelleCuisine, lieuxALaUneDabord } from "@/lib/venues";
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
      "Restaurants, brasseries et bars à privatiser à Genève pour vos événements privés.",
      "Restaurants, brasseries and bars in Geneva you can book for your private events.",
    ),
    alternates: alternates(langue, "/lieux"),
    openGraph: openGraph(langue, "/lieux"),
  };
}

const pastille =
  "rounded-full border-2 border-brun px-4 py-2 text-[14px] font-semibold transition-colors";
const pastilleActive = `${pastille} bg-brun text-creme`;
const pastilleInactive = `${pastille} bg-creme text-brun hover:bg-sable`;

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
  const { cuisine: brut } = await searchParams;
  const cuisine =
    typeof brut === "string" && libelleCuisine(brut) ? brut : undefined;
  const lieux = cuisine ? VENUES.filter((v) => v.cuisine === cuisine) : VENUES;
  // On ne propose que les cuisines représentées dans la sélection.
  const cuisines = CUISINES.filter((c) =>
    VENUES.some((v) => v.cuisine === c.slug),
  );

  return (
    <>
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
              href={lien(langue, "/lieux")}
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
                href={lien(langue, `/lieux?cuisine=${c.slug}`)}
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
        <p className="text-[13px] text-texte-doux" aria-live="polite">
          {langue === "en"
            ? `${lieux.length} venue${lieux.length > 1 ? "s" : ""}${cuisine ? ` · ${libelleCuisine(cuisine, "en")}` : ""}`
            : `${lieux.length} lieu${lieux.length > 1 ? "x" : ""}${cuisine ? ` · cuisine ${libelleCuisine(cuisine)?.toLowerCase()}` : ""}`}
        </p>
      </nav>

      <Grille lieux={lieux} langue={langue} />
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
          {tr(langue, "Les lieux", "The venues")}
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
