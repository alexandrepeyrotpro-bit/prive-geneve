import type { Metadata } from "next";
import { Suspense } from "react";
import { lieuxPourFormulaire } from "@/lib/lieux-formulaire";
import { FormulaireDemande, type ValeursDemande } from "@/components/FormulaireDemande";
import { getVenue } from "@/lib/venues";
import { getLangue } from "@/lib/langue";
import { alternates, tr, type Langue } from "@/lib/i18n";
import { openGraph } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const langue = await getLangue();
  return {
    title: tr(langue, "Demander un devis", "Get a quote"),
    description: tr(
      langue,
      "Décrivez votre événement et recevez des offres de lieux genevois.",
      "Tell us about your event and get offers from Geneva venues.",
    ),
    // Formulaire pré-rempli par des paramètres d'URL : une seule version à indexer, aucune.
    robots: { index: false, follow: true },
    alternates: alternates(langue, "/demande"),
    openGraph: openGraph(langue, "/demande"),
  };
}


function premier(valeur: string | string[] | undefined) {
  return Array.isArray(valeur) ? valeur[0] : valeur;
}

async function FormulaireAvecParametres({
  searchParams,
  langue,
}: Pick<PageProps<"/[lang]/demande">, "searchParams"> & { langue: Langue }) {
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
          {tr(langue, "Votre demande part à", "Your request goes to")} <strong className="text-brun">{lieu.nom}</strong>
          {tr(
            langue,
            ", et aux autres restaurants qui correspondent à vos critères : plus d'offres, en un seul clic.",
            ", and to the other restaurants that match your criteria: more offers, in a single click.",
          )}
        </p>
      ) : null}
      <FormulaireDemande initial={initial} lieux={lieuxPourFormulaire(langue)} langue={langue} />
    </>
  );
}

export default async function PageDemande({ searchParams }: PageProps<"/[lang]/demande">) {
  const langue = await getLangue();
  return (
    <section className="bg-creme">
      <div className="mx-auto flex w-full max-w-[880px] flex-col gap-6 px-4 py-16 sm:px-8 lg:py-20">
        <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">
          {tr(langue, "Décrivez votre événement", "Tell us about your event")}
        </h1>
        <p className="max-w-[640px] text-[17px] text-texte-doux">
          {tr(
            langue,
            "Deux minutes suffisent. Les lieux disponibles vous répondent avec une offre.",
            "Two minutes is all it takes. Available venues reply with an offer.",
          )}
        </p>
        <Suspense fallback={<div className="h-[900px] rounded-[24px] bg-creme/60" />}>
          <FormulaireAvecParametres searchParams={searchParams} langue={langue} />
        </Suspense>
      </div>
    </section>
  );
}
