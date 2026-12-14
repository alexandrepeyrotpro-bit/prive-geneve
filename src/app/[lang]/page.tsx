import Image, { getImageProps } from "next/image";
import { Suspense } from "react";
import Link from "next/link";
import { BandeauPartenaires } from "@/components/BandeauPartenaires";
import { VenueCard } from "@/components/VenueCard";
import { lieuxPourFormulaire } from "@/lib/lieux-formulaire";
import { FormulaireDemande } from "@/components/FormulaireDemande";
import { VENUES_A_LA_UNE } from "@/lib/venues";
import type { Metadata } from "next";
import { getLangue } from "@/lib/langue";
import { alternates, lien, tr } from "@/lib/i18n";
import { JsonLd, openGraph, organisation, siteWeb } from "@/lib/seo";
import { PAGES_OCCASIONS, textePageOccasion } from "@/lib/pages-occasions";

export async function generateMetadata(): Promise<Metadata> {
  const langue = await getLangue();
  return { alternates: alternates(langue, "/"), openGraph: openGraph(langue, "/") };
}


const conteneur = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[120px]";
const titreSection = "text-[36px] text-brun sm:text-[52px]";

const ETAPES = {
  fr: [
    { n: "1", titre: "Racontez-nous la fête", texte: "Occasion, date, nombre d'invités, budget." },
    { n: "2", titre: "Les lieux se battent pour vous (gentiment)", texte: "Les lieux disponibles vous répondent directement." },
    { n: "3", titre: "Trinquez, on s'occupe du reste", texte: "Vous choisissez, vous levez votre verre." },
  ],
  en: [
    { n: "1", titre: "Tell us about the party", texte: "Occasion, date, number of guests, budget." },
    { n: "2", titre: "Venues compete for you (nicely)", texte: "Available venues reply to you directly." },
    { n: "3", titre: "Cheers, we'll handle the rest", texte: "You pick one, you raise your glass." },
  ],
};

export default async function Accueil() {
  const langue = await getLangue();
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const {
    props: { srcSet: srcSetLarge },
  } = getImageProps({ src: "/video/banniere-large-poster.jpg", alt: "", fill: true, sizes: "100vw" });
  const posterLarge = { srcSet: srcSetLarge };
  const { props: posterMobile } = getImageProps({
    src: "/video/banniere-poster.jpg",
    alt: "",
    fill: true,
    sizes: "100vw",
    priority: true,
  });

  return (
    <>
      <JsonLd data={[organisation(langue), siteWeb(langue)]} />
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brun-nuit">
        {/* Bannière vidéo Akesso : muette, en boucle ; image fixe si l'utilisateur limite les animations */}
        <picture>
          <source media="(min-width: 1024px)" srcSet={posterLarge.srcSet} />
          <img
            {...posterMobile}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        </picture>
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/video/banniere-large.mp4" type="video/mp4" media="(min-width: 1024px)" />
          <source src="/video/banniere.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brun-nuit/90 via-brun-nuit/70 to-brun-nuit/40" />
        <div className={`${conteneur} flex flex-col items-start gap-7 py-20 lg:py-[140px]`}>
          <h1 className="max-w-[900px] text-[52px] titre-hero text-white sm:text-[72px] lg:text-[104px]">
            {t("Privatisez votre restaurant et bar à Genève.", "Book a restaurant or bar all to yourselves in Geneva.")}
          </h1>
          <p className="max-w-[720px] text-[18px] text-creme-texte lg:text-[20px]">
            {t(
              "Pot de départ, 40 ans de Julie ou EVJF qui promet : trouvez le lieu en 2 minutes.",
              "Leaving drinks, Julie's 40th or a hen party with big plans: find the venue in 2 minutes.",
            )}
          </p>
          <a
            href="#formulaire"
            className="rounded-[32px] bg-creme px-8 py-[18px] text-[16px] font-semibold text-brun transition-colors hover:bg-sable bouton-pop"
          >
            {t("Trouver mon lieu", "Find my venue")}
          </a>
          {/* Sur mobile, les logos défilent juste sous le bouton (Alexandre, 9 déc. 2026). */}
          <div className="w-full sm:hidden">
            <BandeauPartenaires />
          </div>
        </div>
      </section>

      {/* Lieux à la une */}
      <section id="lieux" className="scroll-mt-20 bg-creme">
        <div className={`${conteneur} flex flex-col gap-8 py-20`}>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={titreSection}>{t("Lieux à la une", "Featured venues")}</h2>
            <Link href={lien(langue, "/lieux")} className="text-[15px] font-semibold text-brun underline-offset-4 hover:underline">
              {t("Voir tous les lieux", "See all venues")}
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {VENUES_A_LA_UNE.map((v, i) => (
              <li key={v.slug} className={i >= 3 ? "hidden sm:block" : undefined}>
                <VenueCard venue={v} langue={langue} />
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-etiquette">
            {t(
              "Lieux pressentis, présentés à titre d'exemple : informations non contractuelles.",
              "Prospective venues, shown as examples: details are not binding.",
            )}
          </p>
        </div>
      </section>

      {/* Formulaire de demande, directement sur l'accueil */}
      <section id="formulaire" className="scroll-mt-20 bg-creme">
        <div className="mx-auto flex w-full max-w-[880px] flex-col gap-6 px-4 py-20 sm:px-8">
          <h2 className={titreSection}>{t("Décrivez votre événement", "Tell us about your event")}</h2>
          <p className="max-w-[640px] text-[17px] text-texte-doux">
            {t(
              "Deux minutes suffisent. Les lieux disponibles vous répondent avec une offre.",
              "Two minutes is all it takes. Available venues reply with an offer.",
            )}
          </p>
          <Suspense fallback={<div className="h-[900px] rounded-[24px] bg-creme" />}>
            <FormulaireDemande initial={{ source: "accueil-formulaire" }} lieux={lieuxPourFormulaire(langue)} langue={langue} />
          </Suspense>
        </div>
      </section>

      {/* Bandeau des partenaires qui défilent, sous le formulaire */}
      <section aria-label={t("Nos partenaires", "Our partners")} className="hidden bg-brun-nuit sm:block">
        <div className={`${conteneur} pb-12 pt-8`}>
          <BandeauPartenaires />
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="comment-ca-marche" className="scroll-mt-20 bg-creme">
        <div className={`${conteneur} flex flex-col gap-8 py-20`}>
          <h2 className={titreSection}>{t("Comment ça marche", "How it works")}</h2>
          <ol className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {ETAPES[langue].map((e) => (
              <li key={e.n} className="flex max-w-[370px] flex-col gap-3">
                <span className="cadre-pop flex size-16 -rotate-6 items-center justify-center rounded-full bg-creme font-logo text-[36px] text-brun">
                  {e.n}
                </span>
                <span className="font-logo text-[28px] text-brun uppercase">{e.titre}</span>
                <span className="max-w-[340px] text-[16px] text-texte-doux">{e.texte}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Une page par occasion (SEO, 12 déc. 2026) */}
      <section className="bg-creme">
        <div className={`${conteneur} flex flex-col gap-8 pb-20`}>
          <h2 className={titreSection}>{t("Quelle est l'occasion ?", "What's the occasion?")}</h2>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {PAGES_OCCASIONS.map((o) => {
              const texte = textePageOccasion(o, langue);
              return (
                <li key={o.slug}>
                  <Link
                    href={lien(langue, `/occasions/${o.slug}`)}
                    className="group relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-[24px] p-6"
                  >
                    <Image
                      src={o.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-brun-nuit/90 via-brun-nuit/30 to-transparent" />
                    <span className="font-logo text-[28px] text-white uppercase">{texte.court}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Appel aux restaurants */}
      <section className="bg-brun-nuit">
        <div className={`${conteneur} flex flex-col items-center gap-8 py-[100px] text-center`}>
          <h2 className="text-[40px] text-white sm:text-[64px]">
            {t("Votre salle s'ennuie le mardi soir ?", "Is your dining room bored on Tuesday nights?")}
          </h2>
          <p className="max-w-[700px] text-[18px] text-creme-texte">
            {t(
              "Rejoignez la sélection : 3 premiers mois offerts sans engagement, demandes qualifiées directement dans votre boîte.",
              "Join the selection: first 3 months free with no commitment, qualified requests straight to your inbox.",
            )}
          </p>
          <Link
            href={lien(langue, "/restaurants")}
            className="rounded-[32px] bg-creme px-8 py-4 text-[16px] font-semibold text-brun bouton-pop-sombre"
          >
            {t("Devenir partenaire", "Become a partner")}
          </Link>
        </div>
      </section>
    </>
  );
}
