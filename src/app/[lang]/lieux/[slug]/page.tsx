import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Galerie } from "@/components/Galerie";
import { VenueCard } from "@/components/VenueCard";
import { BoutonCopier, BoutonImprimer } from "@/components/Finitions";
import { CompteurVue, LienDevis } from "@/components/Compteur";
import { occasionLabel } from "@/lib/occasions";
import { AFFICHER_CAPACITES, estALaUne, getVenue, libelleCuisine, localiser, VENUES } from "@/lib/venues";
import { MARQUE } from "@/lib/marque";
import { getLangue } from "@/lib/langue";
import { alternates, lien, tr } from "@/lib/i18n";
import { filAriane, JsonLd, lieu } from "@/lib/seo";
import { openGraph } from "@/lib/seo";

export function generateStaticParams() {
  return VENUES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/lieux/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const langue = await getLangue();
  const brut = getVenue(slug);
  if (!brut) return {};
  const venue = localiser(brut, langue);
  // Titre court (< 60 caractères) : le quartier seulement, le type est dans la description et la page.
  const quartier = venue.quartier && venue.quartier !== "Genève" ? ` (${venue.quartier})` : "";
  return {
    title: tr(langue, `Privatiser ${venue.nom} à Genève${quartier}`, `Book ${venue.nom} in Geneva${quartier}`),
    description: tr(
      langue,
      `${venue.accroche} Anniversaire, repas d'entreprise, EVJF : demandez une offre gratuite et sans engagement.`,
      `${venue.accroche} Birthday, team dinner, hen or stag party: ask for a free, no-strings offer.`,
    ),
    alternates: alternates(langue, `/lieux/${venue.slug}`),
    // Contenu d'exemple : on ne l'expose pas aux moteurs de recherche.
    robots: venue.fictif ? { index: false, follow: true } : undefined,
    openGraph: openGraph(
      langue,
      `/lieux/${venue.slug}`,
      venue.photos?.[0] ? { images: [{ url: venue.photos[0].src, alt: venue.photos[0].alt }] } : {},
    ),
  };
}

export default async function FicheLieu({
  params,
}: PageProps<"/[lang]/lieux/[slug]">) {
  const { slug } = await params;
  const langue = await getLangue();
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const brut = getVenue(slug);
  if (!brut) notFound();
  const venue = localiser(brut, langue);

  // Suggestions : même cuisine d'abord, puis lieux validés, puis lieux à la une.
  const autresLieux = VENUES.filter((v) => v.slug !== venue.slug)
    .map((v) => ({
      v,
      score: (v.cuisine === brut.cuisine ? 4 : 0) + (v.fictif ? 0 : 2) + (estALaUne(v) ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ v }) => v);

  const capacites = AFFICHER_CAPACITES || venue.capacitesValidees;
  const prixAffiche = Boolean(venue.prixValides && venue.prixDes > 0);
  const lienDemande = lien(langue, `/demande?lieu=${venue.slug}&source=fiche-${venue.slug}`);

  return (
    <article className="bg-creme">
      <CompteurVue lieu={venue.slug} />
      <JsonLd
        data={[
          lieu(langue, venue, libelleCuisine(venue.cuisine, langue)),
          filAriane(langue, [
            [MARQUE, "/"],
            [t("Lieux", "Venues"), "/lieux"],
            [venue.nom, `/lieux/${venue.slug}`],
          ]),
        ]}
      />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-4 py-12 sm:px-8 lg:px-[120px] lg:py-16">
        <nav className="text-[14px] text-texte-doux">
          <Link href={lien(langue, "/lieux")} className="hover:text-brun">
            {t("Lieux", "Venues")}
          </Link>{" "}
          / <span className="text-brun">{venue.nom}</span>
        </nav>

        <Galerie venue={venue} langue={langue} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
          <div className="flex flex-col gap-10">
            <header className="flex flex-col gap-3">
              <span className="text-[14px] text-texte-doux">
                {venue.type} · {venue.quartier}
              </span>
              <h1 className="text-[40px] font-bold text-brun sm:text-[48px]">
                {venue.nom}
              </h1>
              <p className="max-w-[680px] text-[18px] text-texte-doux">
                {venue.description}
              </p>
              <ul className="flex flex-wrap gap-2 pt-2">
                {venue.occasions.map((o) => (
                  <li
                    key={o}
                    className="rounded-full bg-sable px-3 py-1 text-[13px] text-brun"
                  >
                    {occasionLabel(o, langue)}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-[14px] font-semibold text-texte-doux">
                <BoutonCopier
                  libelle={t("Copier le lien à partager", "Copy link to share")}
                  libelleCopie={t("Lien copié !", "Link copied!")}
                  className="hover:text-brun"
                />
                <BoutonImprimer libelle={t("Imprimer la fiche", "Print this page")} className="hover:text-brun" />
              </div>
            </header>

            <section className="flex flex-col gap-4">
              <h2 className="text-[24px] font-bold text-brun">
                {t("Espaces privatisables", "Spaces you can book")}
              </h2>
              <ul className="divide-y divide-brun/10 rounded-[16px] bg-creme">
                {venue.espaces.map((e) => (
                  <li
                    key={e.nom}
                    className="flex flex-wrap items-center justify-between gap-2 px-5 py-4"
                  >
                    <span className="font-semibold text-brun">{e.nom}</span>
                    {capacites && (e.assis || e.debout || e.personnes) ? (
                      <span className="text-[14px] text-texte-doux">
                        {[
                          e.assis ? `${e.assis} ${t("assis", "seated")}` : null,
                          e.debout ? `${e.debout} ${t("debout", "standing")}` : null,
                          e.personnes ? `${e.personnes} ${t("personnes", "guests")}` : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>

            {venue.horaires ? (
              <section className="flex flex-col gap-2">
                <h2 className="text-[24px] font-bold text-brun">{t("Quand privatiser", "When you can book")}</h2>
                <p className="text-[16px] text-texte-doux">{venue.horaires}</p>
              </section>
            ) : null}

            {venue.menus.length > 0 ? (
              <section className="flex flex-col gap-4">
                <h2 className="text-[24px] font-bold text-brun">
                  {venue.capacitesValidees || venue.prixValides ? t("Formules pour les groupes", "Group packages") : t("Exemples de menus", "Sample menus")}
                </h2>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {venue.menus.map((m) => (
                    <li
                      key={m.nom}
                      className="flex flex-col gap-1 rounded-[16px] border border-brun/10 p-5"
                    >
                      <span className="font-semibold text-brun">{m.nom}</span>
                      <span className="text-[14px] text-texte-doux">
                        {m.detail}
                      </span>
                      {venue.prixValides && m.prix > 0 ? (
                        <span className="text-[14px] font-semibold text-brun">
                          {t(`Dès ${m.prix} CHF par personne`, `From CHF ${m.prix} per person`)}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

          </div>

          <aside className="h-fit rounded-[24px] bg-brun-nuit p-7 text-white ring-1 ring-brun/20 lg:sticky lg:top-28">
            <p className="text-[13px] font-semibold text-or">
              {t(`Privatiser ${venue.nom}`, `Book ${venue.nom}`)}
            </p>
            <p className="mt-3 text-[28px] font-bold">
              {prixAffiche ? t(`Dès ${venue.prixDes} CHF`, `From CHF ${venue.prixDes}`) : t("Prix sur demande", "Price on request")}
            </p>
            {prixAffiche ? (
              <p className="mt-1 text-[15px] text-creme-texte">{t("par personne", "per person")}</p>
            ) : null}
            {capacites ? (
              <p className="mt-1 text-[15px] text-creme-texte">
                {t(`Jusqu'à ${venue.capaciteMax} invités`, `Up to ${venue.capaciteMax} guests`)}
              </p>
            ) : null}
            <LienDevis
              lieu={venue.slug}
              href={lienDemande}
              className="mt-6 block rounded-[32px] bg-creme px-8 py-4 text-center text-[16px] font-semibold text-brun hover:bg-sable bouton-pop-sombre"
            >
              {t("Demander une offre", "Request an offer")}
            </LienDevis>
            <p className="mt-4 text-[13px] text-creme-texte">
              {t(
                "Réponse directe du lieu. Gratuit, sans engagement et sans mal de crâne.",
                "Straight answer from the venue. Free, no strings attached and no hangover.",
              )}
            </p>
          </aside>
        </div>
        <section className="fondu-separateur flex flex-col gap-6 pt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-[28px] font-bold text-brun sm:text-[32px]">
              {t("D'autres lieux à découvrir", "More venues to explore")}
            </h2>
            <Link href={lien(langue, "/lieux")} className="shrink-0 text-[14px] font-semibold text-brun underline-offset-4 hover:underline">
              {t("Voir tous les lieux", "See all venues")}
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {autresLieux.map((v, i) => (
              <li key={v.slug} className={i >= 2 ? "hidden lg:block" : undefined}>
                <VenueCard venue={v} langue={langue} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Mobile : bouton toujours visible en bas de l'écran */}
      <div className="barre-offre fixed inset-x-0 bottom-0 z-40 bg-creme/95 shadow-[0_-14px_28px_-6px_rgba(0,0,0,0.6)] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 flex-col">
            <span className="text-[16px] font-bold text-brun">
              {prixAffiche ? t(`Dès ${venue.prixDes} CHF / pers.`, `From CHF ${venue.prixDes} pp`) : t("Prix sur demande", "Price on request")}
            </span>
            <span className="text-[13px] text-texte-doux">
              {t("Gratuit et sans engagement", "Free, no strings attached")}
            </span>
          </div>
          <LienDevis
            lieu={venue.slug}
            href={lienDemande}
            className="shrink-0 whitespace-nowrap rounded-[32px] bg-creme px-5 py-3 text-[15px] font-semibold text-brun hover:bg-sable bouton-pop"
          >
            {t("Demander une offre", "Request an offer")}
          </LienDevis>
        </div>
      </div>
    </article>
  );
}
