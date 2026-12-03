import type { Metadata } from "next";
import { VenueCard } from "@/components/VenueCard";
import { VENUES } from "@/lib/venues";

export const metadata: Metadata = {
  title: "Lieux à privatiser à Genève",
  description: "Restaurants, brasseries et bars à privatiser à Genève pour vos événements privés.",
};

export default function PageLieux() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-16 sm:px-8 lg:px-[120px] lg:py-20">
        <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">Les lieux</h1>
        <p className="max-w-[800px] text-[17px] text-texte-doux">
          Une sélection choisie avec soin, photographiée et filmée par nos équipes. Ce que vous
          voyez, c&apos;est ce que vous aurez.
        </p>
        <p className="rounded-xl border border-or/60 bg-or/15 px-4 py-3 text-[13px] text-brun">
          <strong>Contenu d&apos;exemple.</strong> Ces établissements sont des partenaires
          pressentis : aucun n&apos;a encore rejoint la sélection, et leurs informations sont
          fictives.
        </p>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {VENUES.map((v) => (
            <li key={v.slug}>
              <VenueCard venue={v} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
