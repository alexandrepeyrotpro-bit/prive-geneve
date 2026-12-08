import Image from "next/image";
import { PARTENAIRES } from "@/lib/partenaires";

const HAUTEUR = 160;

/**
 * Bandeau des restaurants partenaires, sous la recherche de l'accueil :
 * logos à la craie blanche (comme le logo Tchin ! Tchin !).
 * La liste est dupliquée pour un défilement sans couture ; il s'arrête au survol
 * et ne bouge pas si l'utilisateur limite les animations.
 */
export function BandeauPartenaires() {
  return (
    <div className="flex w-full flex-col pt-6">
      <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul
          aria-label="Restaurants partenaires"
          className="flex w-max animate-defile items-center gap-14 group-hover:[animation-play-state:paused] motion-reduce:animate-none lg:gap-20"
        >
          {[...PARTENAIRES, ...PARTENAIRES].map((p, i) => {
            const doublon = i >= PARTENAIRES.length;
            const hauteur = `calc(var(--h-logo) * ${p.echelle ?? 1})`;
            return (
              <li
                key={`${p.nom}-${i}`}
                aria-hidden={doublon ? true : undefined}
                className="flex shrink-0 items-center [--h-logo:44px] lg:[--h-logo:56px]"
              >
                <Image
                  src={p.logo}
                  alt={doublon ? "" : p.nom}
                  width={p.largeur}
                  height={HAUTEUR}
                  unoptimized
                  className="w-auto max-w-none opacity-90"
                  style={{ height: hauteur }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
