import Image from "next/image";
import Link from "next/link";
import { PARTENAIRES } from "@/lib/partenaires";
import { getLangue } from "@/lib/langue";
import { lien, tr } from "@/lib/i18n";

const HAUTEUR = 160;

/**
 * Bandeau des restaurants partenaires, sous la recherche de l'accueil :
 * logos à la craie blanche (comme le logo Tchin ! Tchin !).
 * La liste est dupliquée pour un défilement sans couture ; il s'arrête au survol
 * et ne bouge pas si l'utilisateur limite les animations. Chaque logo mène à la fiche du lieu.
 */
export async function BandeauPartenaires() {
  const langue = await getLangue();
  return (
    <div className="flex w-full flex-col pt-6">
      <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul
          aria-label={tr(langue, "Restaurants partenaires", "Partner restaurants")}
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
                <Link
                  href={lien(langue, `/lieux/${p.slug}`)}
                  tabIndex={doublon ? -1 : undefined}
                  className="block transition-opacity hover:opacity-100 [&>img]:opacity-90 hover:[&>img]:opacity-100"
                >
                  <Image
                    src={p.logo}
                    alt={doublon ? "" : p.nom}
                    width={p.largeur}
                    height={HAUTEUR}
                    unoptimized
                    loading="eager"
                    className="w-auto max-w-none opacity-90"
                    style={{ height: hauteur }}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
