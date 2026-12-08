import { PARTENAIRES, type Partenaire } from "@/lib/partenaires";

const POLICES: Record<Partenaire["police"], { famille: string; graisse: number }> = {
  logo: { famille: "var(--font-logo)", graisse: 400 },
  italiana: { famille: "var(--font-italiana), serif", graisse: 400 },
  playfair: { famille: "var(--font-playfair), serif", graisse: 700 },
  pacifico: { famille: "var(--font-pacifico), cursive", graisse: 400 },
  sans: { famille: "var(--font-dm-sans), sans-serif", graisse: 700 },
};

/** Nom d'un partenaire à la craie blanche (même filtre que le logo Tchin ! Tchin !). */
function LogoCraie({ p }: { p: Partenaire }) {
  const police = POLICES[p.police];
  return (
    <span
      className="craie-partenaire block whitespace-nowrap text-[26px] leading-none text-[#F4F1EA] lg:text-[32px]"
      style={{
        fontFamily: police.famille,
        fontWeight: police.graisse,
        fontStyle: p.italique ? "italic" : "normal",
        textTransform: p.capitales ? "uppercase" : "none",
        letterSpacing: p.espacement ? `${p.espacement / 100}em` : undefined,
      }}
    >
      {p.nom}
    </span>
  );
}

/**
 * Bandeau des restaurants partenaires, sous la recherche de l'accueil.
 * La liste est dupliquée pour un défilement sans couture ; il s'arrête au survol
 * et ne bouge pas si l'utilisateur limite les animations.
 */
export function BandeauPartenaires() {
  return (
    <div className="flex w-full flex-col gap-4 pt-6">
      <p className="text-[12px] font-semibold tracking-[0.15em] text-creme-texte/80 uppercase">
        Ils nous font confiance
      </p>
      <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Filtre craie partagé par tous les noms */}
        <svg aria-hidden="true" className="absolute h-0 w-0">
          <filter id="craie-partenaires" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves={2} seed={4} result="grain" />
            <feColorMatrix
              in="grain"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 2"
              result="masque"
            />
            <feComposite in="SourceGraphic" in2="masque" operator="in" result="craie" />
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={2} result="bord" />
            <feDisplacementMap in="craie" in2="bord" scale={2} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <ul
          aria-label="Restaurants partenaires"
          className="flex w-max animate-defile items-center gap-14 group-hover:[animation-play-state:paused] motion-reduce:animate-none lg:gap-20"
        >
          {[...PARTENAIRES, ...PARTENAIRES].map((p, i) => (
            <li
              key={`${p.nom}-${i}`}
              aria-hidden={i >= PARTENAIRES.length ? true : undefined}
              className="-rotate-2"
            >
              <LogoCraie p={p} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
