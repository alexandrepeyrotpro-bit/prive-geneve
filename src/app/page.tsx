import { getImageProps } from "next/image";
import { Suspense } from "react";
import Link from "next/link";
import { BandeauPartenaires } from "@/components/BandeauPartenaires";
import { BarreRecherche } from "@/components/BarreRecherche";
import { VenueCard } from "@/components/VenueCard";
import { FormulaireDemande } from "@/components/FormulaireDemande";
import { VENUES, VENUES_A_LA_UNE } from "@/lib/venues";

const LIEUX = VENUES.map((v) => ({ slug: v.slug, nom: v.nom }));

const conteneur = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[120px]";
const titreSection = "text-[36px] text-brun sm:text-[52px]";

const ETAPES = [
  { n: "1", titre: "Décrivez votre fête", texte: "Occasion, date, nombre d'invités, budget." },
  { n: "2", titre: "Recevez vos offres", texte: "Les lieux disponibles vous répondent sous 48 h." },
  { n: "3", titre: "Célébrez", texte: "Vous choisissez, on s'occupe du reste." },
];

export default function Accueil() {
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
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brun-nuit/90 via-brun-moyen/75 to-brun-nuit/40" />
        <div className={`${conteneur} flex flex-col items-start gap-7 py-20 lg:py-[140px]`}>
          <p className="-rotate-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-bold tracking-wide text-brun uppercase">
            Événements privés à Genève
          </p>
          <h1 className="max-w-[900px] text-[52px] text-white sm:text-[72px] lg:text-[104px]">
            Privatisez votre restaurant à Genève.
          </h1>
          <p className="max-w-[720px] text-[18px] text-creme-texte lg:text-[20px]">
            Repas d&apos;entreprise, anniversaires, baptêmes, sortie entre amis. Trouvez le lieu
            parfait en 2 minutes, recevez une offre en 48 h.
          </p>
          <BarreRecherche />
          <BandeauPartenaires />
        </div>
      </section>

      {/* Lieux à la une */}
      <section id="lieux" className="scroll-mt-20 bg-creme">
        <div className={`${conteneur} flex flex-col gap-8 py-20`}>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={titreSection}>Lieux à la une</h2>
            <Link href="/lieux" className="text-[15px] font-semibold text-brun underline-offset-4 hover:underline">
              Voir tous les lieux
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {VENUES_A_LA_UNE.map((v) => (
              <li key={v.slug}>
                <VenueCard venue={v} />
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-etiquette">
            Lieux pressentis, présentés à titre d&apos;exemple : informations non contractuelles.
          </p>
        </div>
      </section>

      {/* Formulaire de demande, directement sur l'accueil */}
      <section id="formulaire" className="scroll-mt-20 bg-white">
        <div className="mx-auto flex w-full max-w-[880px] flex-col gap-6 px-4 py-20 sm:px-8">
          <h2 className={titreSection}>Décrivez votre fête</h2>
          <p className="max-w-[640px] text-[17px] text-texte-doux">
            Deux minutes suffisent. Les lieux disponibles vous répondent avec une offre sous 48 h.
          </p>
          <Suspense fallback={<div className="h-[900px] rounded-[24px] bg-creme" />}>
            <FormulaireDemande initial={{ source: "accueil-formulaire" }} lieux={LIEUX} />
          </Suspense>
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="comment-ca-marche" className="scroll-mt-20 bg-creme">
        <div className={`${conteneur} flex flex-col gap-8 py-20`}>
          <h2 className={titreSection}>Comment ça marche</h2>
          <ol className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {ETAPES.map((e) => (
              <li key={e.n} className="flex max-w-[370px] flex-col gap-3">
                <span className="cadre-pop flex size-16 -rotate-6 items-center justify-center rounded-full bg-white font-logo text-[36px] text-brun">
                  {e.n}
                </span>
                <span className="font-logo text-[28px] text-brun uppercase">{e.titre}</span>
                <span className="max-w-[340px] text-[16px] text-texte-doux">{e.texte}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Appel aux restaurants */}
      <section className="bg-brun">
        <div className={`${conteneur} flex flex-col items-center gap-8 py-[100px] text-center`}>
          <h2 className="text-[40px] text-white sm:text-[64px]">
            Vous avez un lieu à privatiser ?
          </h2>
          <p className="max-w-[700px] text-[18px] text-creme-texte">
            Rejoignez la sélection : shooting photo et vidéo inclus, demandes qualifiées directement
            dans votre boîte.
          </p>
          <Link
            href="/restaurants"
            className="rounded-[32px] bg-white px-8 py-4 text-[16px] font-semibold text-brun bouton-pop-sombre"
          >
            Devenir partenaire
          </Link>
        </div>
      </section>
    </>
  );
}
