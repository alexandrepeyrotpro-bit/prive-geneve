import Image from "next/image";
import Link from "next/link";
import { libelleCuisine, type Venue } from "@/lib/venues";
import { PhotoProvisoire } from "./PhotoProvisoire";

export function VenueCard({ venue }: { venue: Venue }) {
  const couverture = venue.photos?.[0];
  return (
    <Link href={`/lieux/${venue.slug}`} className="group flex flex-col gap-[10px]">
      {couverture ? (
        <div className="cadre-pop relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-taupe transition-transform group-hover:-rotate-1 sm:aspect-[282/340]">
          <Image
            src={couverture.src}
            alt={couverture.alt}
            fill
            sizes="(min-width: 1280px) 282px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <PhotoProvisoire
          teinte={venue.teinte}
          className="aspect-[4/3] w-full sm:aspect-[282/340]"
          legende="Photos à venir"
        />
      )}
      <span className="text-[11px] font-semibold text-etiquette">
        {couverture ? "Photo Akesso" : "Shooting Akesso à venir"}
      </span>
      <span className="font-logo text-[26px] leading-none text-brun uppercase group-hover:text-or">{venue.nom}</span>
      <span className="text-[14px] text-texte-doux">
        {venue.type} · {libelleCuisine(venue.cuisine)} · {venue.quartier}
      </span>
      <span className="text-[14px] text-brun">
        Jusqu&apos;à {venue.capaciteMax} invités · dès {venue.prixDes} CHF/pers.
      </span>
    </Link>
  );
}
