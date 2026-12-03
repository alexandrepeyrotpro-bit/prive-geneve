import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BandeauFictif } from "@/components/BandeauFictif";
import { PhotoProvisoire } from "@/components/PhotoProvisoire";
import { occasionLabel } from "@/lib/occasions";
import { getVenue, VENUES } from "@/lib/venues";

export function generateStaticParams() {
  return VENUES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lieux/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const venue = getVenue(slug);
  if (!venue) return {};
  return {
    title: `Privatiser ${venue.nom}`,
    description: `${venue.accroche} Jusqu'à ${venue.capaciteMax} invités, dès ${venue.prixDes} CHF par personne.`,
  };
}

export default async function FicheLieu({ params }: PageProps<"/lieux/[slug]">) {
  const { slug } = await params;
  const venue = getVenue(slug);
  if (!venue) notFound();

  const lienDemande = `/demande?lieu=${venue.slug}&source=fiche-${venue.slug}`;

  return (
    <article className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-4 py-12 sm:px-8 lg:px-[120px] lg:py-16">
        <nav className="text-[14px] text-texte-doux">
          <Link href="/lieux" className="hover:text-brun">
            Lieux
          </Link>{" "}
          / <span className="text-brun">{venue.nom}</span>
        </nav>

        {venue.fictif ? <BandeauFictif /> : null}

        {/* Galerie : emplacements des photos et de la vidéo verticale Akesso */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2">
          <PhotoProvisoire teinte={venue.teinte} legende="Photo Akesso à venir" className="col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto" />
          <PhotoProvisoire teinte="#e3d5c0" className="aspect-square" />
          <PhotoProvisoire teinte="#efe6d8" legende="Vidéo verticale" className="row-span-2 aspect-[9/16] lg:aspect-auto" />
          <PhotoProvisoire teinte="#d9c9b2" className="aspect-square" />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
          <div className="flex flex-col gap-10">
            <header className="flex flex-col gap-3">
              <span className="text-[14px] text-texte-doux">
                {venue.type} · {venue.quartier}
              </span>
              <h1 className="text-[40px] font-bold text-brun sm:text-[48px]">{venue.nom}</h1>
              <p className="max-w-[680px] text-[18px] text-texte-doux">{venue.description}</p>
              <ul className="flex flex-wrap gap-2 pt-2">
                {venue.occasions.map((o) => (
                  <li key={o} className="rounded-full bg-sable px-3 py-1 text-[13px] text-brun">
                    {occasionLabel(o)}
                  </li>
                ))}
              </ul>
            </header>

            <section className="flex flex-col gap-4">
              <h2 className="text-[24px] font-bold text-brun">Espaces privatisables</h2>
              <ul className="divide-y divide-brun/10 rounded-[16px] bg-creme">
                {venue.espaces.map((e) => (
                  <li key={e.nom} className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
                    <span className="font-semibold text-brun">{e.nom}</span>
                    <span className="text-[14px] text-texte-doux">
                      {e.assis} assis · {e.debout} debout
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-[24px] font-bold text-brun">Exemples de menus</h2>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {venue.menus.map((m) => (
                  <li key={m.nom} className="flex flex-col gap-1 rounded-[16px] border border-brun/10 p-5">
                    <span className="font-semibold text-brun">{m.nom}</span>
                    <span className="text-[14px] text-texte-doux">{m.detail}</span>
                    <span className="pt-2 text-[15px] text-brun">dès {m.prix} CHF / pers.</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="text-[24px] font-bold text-brun">Avis</h2>
              <p className="text-[15px] text-texte-doux">
                Les avis des premiers événements apparaîtront ici.
              </p>
            </section>
          </div>

          <aside className="h-fit rounded-[24px] bg-brun p-7 text-white lg:sticky lg:top-28">
            <p className="text-[13px] font-semibold text-or">Privatiser {venue.nom}</p>
            <p className="mt-3 text-[28px] font-bold">dès {venue.prixDes} CHF / pers.</p>
            <p className="mt-1 text-[15px] text-creme-texte">Jusqu&apos;à {venue.capaciteMax} invités</p>
            <Link
              href={lienDemande}
              className="mt-6 block rounded-[32px] bg-or px-8 py-4 text-center text-[16px] font-semibold text-brun hover:bg-or-fonce"
            >
              Demander une offre
            </Link>
            <p className="mt-4 text-[13px] text-creme-texte">
              Réponse du lieu sous 48 h. Gratuit et sans engagement.
            </p>
          </aside>
        </div>
      </div>
    </article>
  );
}
