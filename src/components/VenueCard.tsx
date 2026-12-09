import Image from "next/image";
import Link from "next/link";
import { AFFICHER_CAPACITES, libelleCuisine, type Venue } from "@/lib/venues";
import { PhotoProvisoire } from "./PhotoProvisoire";

export function VenueCard({ venue, coeur = false }: { venue: Venue; coeur?: boolean }) {
  const couverture = venue.couverture ?? venue.photos?.[0];
  return (
    <Link href={`/lieux/${venue.slug}`} className="group flex flex-col gap-[10px]">
      {couverture ? (
        <div className="cadre-pop relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-taupe transition-transform group-hover:-rotate-1">
          <Image
            src={couverture.src}
            alt={couverture.alt}
            fill
            sizes="(min-width: 1280px) 282px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {coeur && (
            <span className="absolute top-3 right-3 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]" title="À la une">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden>
                <path d="M12 21s-7.5-4.6-10-9.5C.5 8.3 2.4 4.5 6 4.5c2.2 0 3.6 1.2 4.5 2.5h3C14.4 5.7 15.8 4.5 18 4.5c3.6 0 5.5 3.8 4 7-2.5 4.9-10 9.5-10 9.5z" />
              </svg>
              <span className="sr-only">À la une</span>
            </span>
          )}
        </div>
      ) : (
        <PhotoProvisoire
          teinte={venue.teinte}
          className="aspect-[4/3] w-full"
          legende="Photos à venir"
        />
      )}
      {couverture && venue.photosAkesso === false ? (
        // Garde la hauteur de la ligne pour aligner les cartes entre elles.
        <span aria-hidden className="invisible text-[11px]">&nbsp;</span>
      ) : (
        <span className="text-[11px] font-semibold text-etiquette">
          {couverture ? "Photo Akesso" : "Shooting Akesso à venir"}
        </span>
      )}
      <span className="font-logo text-[26px] leading-none text-brun uppercase group-hover:text-or">{venue.nom}</span>
      <span className="text-[14px] text-texte-doux">
        {venue.type} · {libelleCuisine(venue.cuisine)} · {venue.quartier}
      </span>
      {AFFICHER_CAPACITES ? (
        <span className="text-[14px] text-brun">
          Jusqu&apos;à {venue.capaciteMax} invités
        </span>
      ) : null}
    </Link>
  );
}
