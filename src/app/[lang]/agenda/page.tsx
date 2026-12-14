import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { aujourdhui, dateLongue, EVENEMENTS, localiserEvenement } from "@/lib/blog";
import { getVenue } from "@/lib/venues";
import { getLangue } from "@/lib/langue";
import { alternates, lien, tr } from "@/lib/i18n";
import { evenements, JsonLd, openGraph } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const langue = await getLangue();
  return {
    title: tr(langue, "Agenda : les soirées à ne pas rater à Genève", "What's on: nights not to miss in Geneva"),
    description: tr(
      langue,
      "Soirées de Noël, ouvertures exceptionnelles, DJ sets : l'agenda des restaurants et bars de notre sélection à Genève.",
      "Christmas parties, one-off openings, DJ sets: what's on at the restaurants and bars in our Geneva selection.",
    ),
    alternates: alternates(langue, "/agenda"),
    openGraph: openGraph(langue, "/agenda"),
  };
}

export default async function PageAgenda() {
  const langue = await getLangue();
  return (
    <section className="bg-creme">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-8 px-4 py-16 sm:px-8 lg:py-20">
        <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">{tr(langue, "L'agenda", "What's on")}</h1>
        <p className="max-w-[800px] text-[17px] text-texte-doux">
          {tr(
            langue,
            "Les soirées qui se préparent dans nos adresses. Notez, réservez, trinquez.",
            "The nights being planned at our venues. Note them down, book, raise a glass.",
          )}
        </p>
        <ListeAgenda />
      </div>
    </section>
  );
}

/** Recalculée toutes les heures pour que les dates passées disparaissent d'elles-mêmes. */
async function ListeAgenda() {
  "use cache";
  cacheLife("hours");
  const langue = await getLangue();
  const jour = aujourdhui();
  // Une ligne par date à venir, dans l'ordre.
  const lignes = EVENEMENTS.map((e) => localiserEvenement(e, langue)).flatMap((e) =>
    e.dates.filter((d) => d >= jour).map((d) => ({ ...e, date: d })),
  ).sort((a, b) => a.date.localeCompare(b.date));

  return lignes.length === 0 ? (
          <p className="text-[17px] text-texte-doux">
            {tr(langue, "Rien de prévu pour l'instant… mais ça ne saurait tarder.", "Nothing planned yet… but watch this space.")}
          </p>
        ) : (
          <>
            <JsonLd
              data={lignes.flatMap((e) =>
                evenements(langue, { ...e, dates: [e.date] }, getVenue(e.lieu)?.nom ?? e.nomLieu ?? e.titre),
              )}
            />
          <ul className="flex flex-col gap-6">
            {lignes.map((e) => {
              const venue = getVenue(e.lieu);
              const [, , j] = e.date.split("-");
              const mois = dateLongue(e.date, false, langue).split(" ")[1];
              return (
                <li
                  key={`${e.article ?? e.lieu}-${e.date}`}
                  className="grid grid-cols-[72px_1fr] gap-4 rounded-2xl bg-brun-nuit/70 p-4 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.7)] sm:grid-cols-[88px_1fr_120px] sm:gap-6 sm:p-5"
                >
                  <time
                    dateTime={e.date}
                    className="flex flex-col items-center justify-center rounded-xl bg-brun py-3 text-creme"
                  >
                    <span className="font-logo text-[36px] leading-none">{Number(j)}</span>
                    <span className="text-[12px] uppercase tracking-wide">{mois}</span>
                  </time>
                  <div className="flex flex-col gap-1">
                    <span className="text-[13px] text-etiquette">
                      {dateLongue(e.date, true, langue)} · {e.horaire}
                    </span>
                    {e.article ? (
                      <Link href={lien(langue, `/blog/${e.article}`)} className="text-[20px] font-bold leading-tight text-brun hover:text-or">
                        {e.titre}
                      </Link>
                    ) : (
                      <span className="text-[20px] font-bold leading-tight text-brun">{e.titre}</span>
                    )}
                    {venue ? (
                      <Link href={lien(langue, `/lieux/${venue.slug}`)} className="text-[15px] font-semibold text-brun underline decoration-or decoration-2 underline-offset-4">
                        {venue.nom}
                      </Link>
                    ) : (
                      e.nomLieu && <span className="text-[15px] font-semibold text-brun">{e.nomLieu}</span>
                    )}
                    <p className="text-[15px] text-texte-doux">{e.resume}</p>
                  </div>
                  {e.article ? (
                    <Link href={lien(langue, `/blog/${e.article}`)} className="relative hidden aspect-[4/5] overflow-hidden rounded-xl sm:block">
                      <Image src={e.visuel.src} alt={e.visuel.alt} fill sizes="120px" className="object-cover" />
                    </Link>
                  ) : (
                    <div className="relative hidden aspect-[4/5] overflow-hidden rounded-xl sm:block">
                      <Image src={e.visuel.src} alt={e.visuel.alt} fill sizes="120px" className="object-cover" />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          </>
        );
}
