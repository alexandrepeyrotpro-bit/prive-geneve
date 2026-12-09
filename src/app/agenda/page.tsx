import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { aujourdhui, dateLongue, EVENEMENTS } from "@/lib/blog";
import { getVenue } from "@/lib/venues";

export const metadata: Metadata = {
  title: "Agenda : les soirées à ne pas rater à Genève",
  description:
    "Soirées de Noël, ouvertures exceptionnelles, DJ sets : l'agenda des restaurants et bars de notre sélection à Genève.",
  alternates: { canonical: "/agenda" },
};

export default function PageAgenda() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-8 px-4 py-16 sm:px-8 lg:py-20">
        <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">L&apos;agenda</h1>
        <p className="max-w-[800px] text-[17px] text-texte-doux">
          Les soirées qui se préparent dans nos adresses. Notez, réservez, trinquez.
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
  const jour = aujourdhui();
  // Une ligne par date à venir, dans l'ordre.
  const lignes = EVENEMENTS.flatMap((e) =>
    e.dates.filter((d) => d >= jour).map((d) => ({ ...e, date: d })),
  ).sort((a, b) => a.date.localeCompare(b.date));

  return lignes.length === 0 ? (
          <p className="text-[17px] text-texte-doux">
            Rien de prévu pour l&apos;instant… mais ça ne saurait tarder.
          </p>
        ) : (
          <ul className="flex flex-col gap-6">
            {lignes.map((e) => {
              const venue = getVenue(e.lieu);
              const [, , j] = e.date.split("-");
              const mois = dateLongue(e.date).split(" ")[1];
              return (
                <li
                  key={`${e.article}-${e.date}`}
                  className="grid grid-cols-[72px_1fr] gap-4 rounded-2xl border-2 border-brun p-4 sm:grid-cols-[88px_1fr_120px] sm:gap-6 sm:p-5"
                >
                  <time
                    dateTime={e.date}
                    className="flex flex-col items-center justify-center rounded-xl bg-brun py-3 text-white"
                  >
                    <span className="font-logo text-[36px] leading-none">{Number(j)}</span>
                    <span className="text-[12px] uppercase tracking-wide">{mois}</span>
                  </time>
                  <div className="flex flex-col gap-1">
                    <span className="text-[13px] text-etiquette">
                      {dateLongue(e.date, true)} · {e.horaire}
                    </span>
                    <Link href={`/blog/${e.article}`} className="text-[20px] font-bold leading-tight text-brun hover:text-or">
                      {e.titre}
                    </Link>
                    {venue && (
                      <Link href={`/lieux/${venue.slug}`} className="text-[15px] font-semibold text-brun underline decoration-or decoration-2 underline-offset-4">
                        {venue.nom}
                      </Link>
                    )}
                    <p className="text-[15px] text-texte-doux">{e.resume}</p>
                  </div>
                  <Link href={`/blog/${e.article}`} className="relative hidden aspect-[4/5] overflow-hidden rounded-xl sm:block">
                    <Image src={e.visuel.src} alt={e.visuel.alt} fill sizes="120px" className="object-cover" />
                  </Link>
                </li>
              );
            })}
          </ul>
        );
}
