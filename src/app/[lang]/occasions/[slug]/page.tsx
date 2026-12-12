import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FormulaireDemande } from "@/components/FormulaireDemande";
import { VenueCard } from "@/components/VenueCard";
import { getLangue } from "@/lib/langue";
import { alternates, lien, tr } from "@/lib/i18n";
import { MARQUE } from "@/lib/marque";
import { PAGES_OCCASIONS, getPageOccasion, textePageOccasion } from "@/lib/pages-occasions";
import { faq, filAriane, JsonLd, listeLieux, openGraph } from "@/lib/seo";
import { estALaUne, VENUES } from "@/lib/venues";

export function generateStaticParams() {
  return PAGES_OCCASIONS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/occasions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const langue = await getLangue();
  const page = getPageOccasion(slug);
  if (!page) return {};
  const texte = textePageOccasion(page, langue);
  const chemin = `/occasions/${page.slug}`;
  return {
    title: texte.titre,
    description: texte.description,
    alternates: alternates(langue, chemin),
    openGraph: openGraph(langue, chemin, {
      title: texte.titre,
      description: texte.description,
      images: [{ url: page.image, alt: texte.h1 }],
    }),
  };
}

const LIEUX = VENUES.map((v) => ({ slug: v.slug, nom: v.nom }));

export default async function PageOccasion({ params }: PageProps<"/[lang]/occasions/[slug]">) {
  const { slug } = await params;
  const langue = await getLangue();
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const page = getPageOccasion(slug);
  if (!page) notFound();
  const texte = textePageOccasion(page, langue);
  const chemin = `/occasions/${page.slug}`;

  // Lieux de l'occasion : validés par le lieu d'abord, puis lieux à la une.
  const lieux = VENUES.filter((v) => v.occasions.includes(page.occasion))
    .map((v) => ({ v, score: (v.fictif ? 0 : 2) + (estALaUne(v) ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ v }) => v);
  const autres = PAGES_OCCASIONS.filter((p) => p.slug !== page.slug);

  return (
    <article className="bg-creme">
      <JsonLd
        data={[
          filAriane(langue, [
            [MARQUE, "/"],
            [texte.court, chemin],
          ]),
          faq(texte.faq),
          listeLieux(langue, lieux),
        ]}
      />

      <header className="relative isolate overflow-hidden bg-brun-nuit">
        <Image src={page.image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brun-nuit/95 via-brun-nuit/80 to-brun-nuit/50" />
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-6 px-4 py-16 sm:px-8 lg:px-[120px] lg:py-24">
          <nav className="text-[14px] text-creme-texte">
            <Link href={lien(langue, "/")} className="hover:text-white">
              {t("Accueil", "Home")}
            </Link>{" "}
            / <span className="text-white">{texte.court}</span>
          </nav>
          <h1 className="max-w-[900px] text-[40px] text-white sm:text-[56px]">{texte.h1}</h1>
          <p className="max-w-[720px] text-[18px] text-creme-texte">{texte.intro}</p>
          <a
            href="#formulaire"
            className="rounded-[32px] bg-creme px-8 py-4 text-[16px] font-semibold text-brun transition-colors hover:bg-sable bouton-pop"
          >
            {t("Décrire ma fête", "Describe my party")}
          </a>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-4 py-16 sm:px-8 lg:px-[120px]">
        <section className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {texte.sections.map((s) => (
            <div key={s.titre} className="flex flex-col gap-3">
              <h2 className="text-[24px] font-bold text-brun">{s.titre}</h2>
              <p className="text-[16px] text-texte-doux">{s.texte}</p>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[32px] text-brun sm:text-[44px]">{t("Des lieux pour l'occasion", "Venues for the occasion")}</h2>
            <Link href={lien(langue, "/lieux")} className="text-[15px] font-semibold text-brun underline-offset-4 hover:underline">
              {t("Voir tous les lieux", "See all venues")}
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {lieux.map((v) => (
              <li key={v.slug}>
                <VenueCard venue={v} langue={langue} />
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-etiquette">
            {t(
              "Certains lieux sont présentés à titre d'exemple : informations non contractuelles.",
              "Some venues are shown as examples: details are not binding.",
            )}
          </p>
        </section>

        <section id="formulaire" className="mx-auto flex w-full max-w-[880px] scroll-mt-20 flex-col gap-6">
          <h2 className="text-[32px] text-brun sm:text-[44px]">{t("Décrivez votre événement", "Tell us about your event")}</h2>
          <p className="max-w-[640px] text-[17px] text-texte-doux">
            {t(
              "Deux minutes suffisent. Les lieux disponibles vous répondent avec une offre.",
              "Two minutes is all it takes. Available venues reply with an offer.",
            )}
          </p>
          <Suspense fallback={<div className="h-[900px] rounded-[24px] bg-creme" />}>
            <FormulaireDemande
              initial={{ occasion: page.occasion, source: `occasion-${page.slug}` }}
              lieux={LIEUX}
              langue={langue}
            />
          </Suspense>
        </section>

        <section className="mx-auto flex w-full max-w-[880px] flex-col gap-6">
          <h2 className="text-[32px] text-brun sm:text-[44px]">{t("Questions fréquentes", "FAQ")}</h2>
          <dl className="flex flex-col gap-6">
            {texte.faq.map((f) => (
              <div key={f.q} className="flex flex-col gap-2">
                <dt className="text-[18px] font-semibold text-brun">{f.q}</dt>
                <dd className="text-[16px] text-texte-doux">{f.r}</dd>
              </div>
            ))}
          </dl>
        </section>

        <nav aria-label={t("Autres occasions", "Other occasions")} className="flex flex-wrap items-center gap-3 text-[15px]">
          <span className="text-texte-doux">{t("Autres occasions :", "Other occasions:")}</span>
          {autres.map((p) => (
            <Link
              key={p.slug}
              href={lien(langue, `/occasions/${p.slug}`)}
              className="rounded-full border-2 border-brun px-4 py-2 font-semibold text-brun hover:bg-sable"
            >
              {textePageOccasion(p, langue).court}
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
