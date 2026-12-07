import type { Metadata } from "next";
import { VenueCard } from "@/components/VenueCard";
import Link from "next/link";
import { Suspense } from "react";
import { CUISINES, VENUES, libelleCuisine } from "@/lib/venues";

export const metadata: Metadata = {
  title: "Lieux à privatiser à Genève",
  description:
    "Restaurants, brasseries et bars à privatiser à Genève pour vos événements privés.",
};

const pastille =
  "rounded-full border-2 border-brun px-4 py-2 text-[14px] font-semibold transition-colors";
const pastilleActive = `${pastille} bg-brun text-white`;
const pastilleInactive = `${pastille} bg-white text-brun hover:bg-sable`;

function Grille({ lieux }: { lieux: typeof VENUES }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
      {lieux.map((v) => (
        <li key={v.slug}>
          <VenueCard venue={v} />
        </li>
      ))}
    </ul>
  );
}

async function LieuxFiltres({
  searchParams,
}: Pick<PageProps<"/lieux">, "searchParams">) {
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
        aria-label="Filtrer par type de cuisine"
        className="flex flex-col gap-3"
      >
        <span className="text-[13px] font-semibold text-etiquette">
          Type de cuisine
        </span>
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href="/lieux"
              scroll={false}
              aria-current={cuisine ? undefined : "page"}
              className={cuisine ? pastilleInactive : pastilleActive}
            >
              Toutes
            </Link>
          </li>
          {cuisines.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/lieux?cuisine=${c.slug}`}
                scroll={false}
                aria-current={cuisine === c.slug ? "page" : undefined}
                className={
                  cuisine === c.slug ? pastilleActive : pastilleInactive
                }
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-texte-doux" aria-live="polite">
          {lieux.length} lieu{lieux.length > 1 ? "x" : ""}
          {cuisine
            ? ` · cuisine ${libelleCuisine(cuisine)?.toLowerCase()}`
            : ""}
        </p>
      </nav>

      <Grille lieux={lieux} />
    </>
  );
}

export default function PageLieux({ searchParams }: PageProps<"/lieux">) {
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-16 sm:px-8 lg:px-[120px] lg:py-20">
        <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">
          Les lieux
        </h1>
        <p className="max-w-[800px] text-[17px] text-texte-doux">
          Une sélection choisie avec soin, photographiée et filmée par nos
          équipes. Ce que vous voyez, c&apos;est ce que vous aurez.
        </p>
        <p className="rounded-xl border border-or/60 bg-or/15 px-4 py-3 text-[13px] text-brun">
          <strong>Contenu d&apos;exemple.</strong> Ces établissements sont des
          partenaires pressentis : aucun n&apos;a encore rejoint la sélection,
          et leurs informations sont fictives.
        </p>
        <Suspense fallback={<Grille lieux={VENUES} />}>
          <LieuxFiltres searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
