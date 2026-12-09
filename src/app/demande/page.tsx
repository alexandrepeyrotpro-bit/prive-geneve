import type { Metadata } from "next";
import { Suspense } from "react";
import { FormulaireDemande, type ValeursDemande } from "@/components/FormulaireDemande";
import { getVenue, VENUES } from "@/lib/venues";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Décrivez votre événement et recevez des offres de lieux genevois sous 48 h.",
  // Formulaire pré-rempli par des paramètres d'URL : une seule version à indexer, aucune.
  robots: { index: false, follow: true },
};

const LIEUX = VENUES.map((v) => ({ slug: v.slug, nom: v.nom }));

function premier(valeur: string | string[] | undefined) {
  return Array.isArray(valeur) ? valeur[0] : valeur;
}

async function FormulaireAvecParametres({ searchParams }: Pick<PageProps<"/demande">, "searchParams">) {
  const p = await searchParams;
  const initial: ValeursDemande = {
    occasion: premier(p.occasion),
    date: premier(p.date),
    invites: premier(p.invites),
    budget: premier(p.budget),
    lieu: premier(p.lieu),
    source: premier(p.source),
  };
  const lieu = initial.lieu ? getVenue(initial.lieu) : undefined;
  return (
    <>
      {lieu ? (
        <p className="text-[15px] text-texte-doux">
          Demande pour <strong className="text-brun">{lieu.nom}</strong>. Nous pourrons aussi vous
          proposer 2 ou 3 lieux similaires.
        </p>
      ) : null}
      <FormulaireDemande initial={initial} lieux={LIEUX} />
    </>
  );
}

export default function PageDemande({ searchParams }: PageProps<"/demande">) {
  return (
    <section className="bg-creme">
      <div className="mx-auto flex w-full max-w-[880px] flex-col gap-6 px-4 py-16 sm:px-8 lg:py-20">
        <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">Décrivez votre événement</h1>
        <p className="max-w-[640px] text-[17px] text-texte-doux">
          Deux minutes suffisent. Les lieux disponibles vous répondent avec une offre sous 48 h.
        </p>
        <Suspense fallback={<div className="h-[900px] rounded-[24px] bg-white/60" />}>
          <FormulaireAvecParametres searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
