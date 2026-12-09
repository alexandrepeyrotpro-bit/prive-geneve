import Image from "next/image";
import type { Venue } from "@/lib/venues";
import { tr, type Langue } from "@/lib/i18n";
import { PhotoProvisoire } from "./PhotoProvisoire";

/** Galerie de la fiche lieu : une grande photo et quatre petites, puis les suivantes par rangées de quatre. */
export function Galerie({ venue, langue = "fr" }: { venue: Venue; langue?: Langue }) {
  const photos = venue.photos ?? [];
  if (photos.length === 0) {
    return (
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2">
        <PhotoProvisoire
          teinte={venue.teinte}
          legende={tr(langue, "Photos Akesso à venir", "Akesso photos coming soon")}
          className="col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto"
        />
        <PhotoProvisoire teinte="#e3d5c0" className="aspect-square" />
        <PhotoProvisoire teinte="#efe6d8" className="aspect-square" />
        <PhotoProvisoire teinte="#d9c9b2" className="aspect-square" />
        <PhotoProvisoire teinte="#e3d5c0" className="aspect-square" />
      </div>
    );
  }
  const [principale, ...autres] = photos;
  const suite = autres.slice(4);
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2">
        <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-[16px] bg-taupe lg:row-span-2 lg:aspect-auto">
          <Image
            src={principale.src}
            alt={principale.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        {autres.slice(0, 4).map((p) => (
          <div
            key={p.src}
            className="relative aspect-square overflow-hidden rounded-[16px] bg-taupe"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      {suite.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {suite.map((p) => (
            <div
              key={p.src}
              className="relative aspect-square overflow-hidden rounded-[16px] bg-taupe"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
