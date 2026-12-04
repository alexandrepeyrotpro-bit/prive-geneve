import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { BarreRecherche } from "@/components/BarreRecherche";
import { VenueCard } from "@/components/VenueCard";
import { OCCASIONS } from "@/lib/occasions";
import { VENUES_A_LA_UNE } from "@/lib/venues";

const conteneur = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[120px]";
const titreSection = "text-[28px] font-bold text-brun sm:text-[36px]";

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
          <p className="text-[13px] font-semibold tracking-wide text-or uppercase">
            Événements privés à Genève
          </p>
          <h1 className="max-w-[900px] text-[40px] leading-tight font-bold text-white sm:text-[52px] lg:text-[64px] lg:leading-[1.2]">
            Privatisez votre restaurant <br className="hidden lg:block" />
            à Genève.
          </h1>
          <p className="max-w-[720px] text-[18px] text-creme-texte lg:text-[20px]">
            Anniversaires, bar-mitzvahs, baptêmes, repas d&apos;entreprise. Trouvez le lieu parfait
            en 2 minutes, recevez une offre en 48 h.
          </p>
          <BarreRecherche />
        </div>
      </section>

      {/* Lieux à la une */}
      <section id="lieux" className="scroll-mt-20 bg-creme">
        <div className={`${conteneur} flex flex-col gap-8 py-20`}>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-8">
              <h2 className={titreSection}>Lieux à la une</h2>
              <p className="max-w-[800px] text-[17px] text-texte-doux">
                Photographiés et filmés par nos équipes. Ce que vous voyez, c&apos;est ce que vous
                aurez.
              </p>
            </div>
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

      {/* Occasions */}
      <section id="occasions" className="scroll-mt-20 bg-white">
        <div className={`${conteneur} flex flex-col gap-8 py-20`}>
          <h2 className={titreSection}>Pour chaque occasion</h2>
          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-6">
            {OCCASIONS.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/demande?occasion=${o.slug}&source=accueil-occasion`}
                  className="group relative isolate flex aspect-square flex-col justify-end overflow-hidden rounded-[16px] bg-sable p-5"
                >
                  <Image
                    src={o.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 180px, (min-width: 640px) 33vw, 50vw"
                    className="-z-10 object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: o.cadrage }}
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brun-nuit/80 via-brun-nuit/20 to-transparent" />
                  <span className="text-[16px] font-semibold text-white">{o.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="comment-ca-marche" className="scroll-mt-20 bg-creme">
        <div className={`${conteneur} flex flex-col gap-8 py-20`}>
          <h2 className={titreSection}>Comment ça marche</h2>
          <ol className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {ETAPES.map((e) => (
              <li key={e.n} className="flex max-w-[370px] flex-col gap-3">
                <span className="text-[48px] font-bold text-or">{e.n}</span>
                <span className="text-[22px] font-semibold text-brun">{e.titre}</span>
                <span className="max-w-[340px] text-[16px] text-texte-doux">{e.texte}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Appel aux restaurants */}
      <section className="bg-brun">
        <div className={`${conteneur} flex flex-col items-center gap-8 py-[100px] text-center`}>
          <h2 className="text-[30px] font-bold text-white sm:text-[40px]">
            Vous avez un lieu à privatiser ?
          </h2>
          <p className="max-w-[700px] text-[18px] text-creme-texte">
            Rejoignez la sélection : shooting photo et vidéo inclus, demandes qualifiées directement
            dans votre boîte.
          </p>
          <Link
            href="/restaurants"
            className="rounded-[32px] bg-or px-8 py-4 text-[16px] font-semibold text-brun hover:bg-or-fonce"
          >
            Devenir partenaire
          </Link>
        </div>
      </section>
    </>
  );
}
