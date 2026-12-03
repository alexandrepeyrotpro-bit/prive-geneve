import Link from "next/link";
import type { Venue } from "@/lib/venues";
import { PhotoProvisoire } from "./PhotoProvisoire";

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Link href={`/lieux/${venue.slug}`} className="group flex flex-col gap-[10px]">
      <PhotoProvisoire
        teinte={venue.teinte}
        className="aspect-[4/3] w-full sm:aspect-[282/340] transition-transform duration-300 group-hover:scale-[1.01]"
        legende={venue.fictif ? "Exemple" : undefined}
      />
      <span className="text-[11px] font-semibold text-etiquette">Photo Akesso</span>
      <span className="text-[20px] font-bold text-brun group-hover:underline">{venue.nom}</span>
      <span className="text-[14px] text-texte-doux">
        {venue.type} · {venue.quartier}
      </span>
      <span className="text-[14px] text-brun">
        Jusqu&apos;à {venue.capaciteMax} invités · dès {venue.prixDes} CHF/pers.
      </span>
    </Link>
  );
}
