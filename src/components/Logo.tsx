import { LOGO, MARQUE } from "@/lib/marque";

/**
 * Logo « Tchin ! Tchin ! » façon craie sur ardoise (piste 11c, choisie le 8 déc. 2026) :
 * Anton en capitales, penché, lettres à la craie blanche (noire sur fond clair),
 * seuls les deux « ! » en couleur : tomate puis jaune.
 * Dessiné en SVG pour que le grain de craie suive la taille du logo.
 */
/** Trait en zigzag qui balaie le logo de gauche à droite : il sert de masque pour l'écrire « à la craie ». */
const ZIGZAG = `M-10,-10 ${Array.from({ length: 38 }, (_, i) => `L${i * 14 + 4},${i % 2 ? -10 : 150}`).join(" ")}`;

export function Logo({
  sombre = false,
  anime = false,
  className = "",
}: {
  sombre?: boolean;
  /** Écrit le logo à la craie au chargement de la page (une seule fois). */
  anime?: boolean;
  className?: string;
}) {
  const encre = sombre ? "#F4F1EA" : "var(--color-brun)";
  const id = sombre ? "craie-logo-sombre" : "craie-logo";
  const masque = `${id}-ecriture`;
  const [mot1, mot2] = LOGO.map((m) => m.replace(/!$/, "").toUpperCase());
  return (
    <svg
      role="img"
      aria-label={MARQUE}
      viewBox="0 0 500 135"
      className={`inline-block h-[1.3em] w-auto overflow-visible ${className}`}
    >
      <defs>
        <filter
          id={id}
          x="-10"
          y="-10"
          width="520"
          height="160"
          filterUnits="userSpaceOnUse"
          primitiveUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9 0.35"
            numOctaves={2}
            seed={4}
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 2"
            result="masque"
          />
          <feComposite
            in="SourceGraphic"
            in2="masque"
            operator="in"
            result="craie"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.03"
            numOctaves={2}
            seed={2}
            result="bord"
          />
          <feDisplacementMap
            in="craie"
            in2="bord"
            scale={3}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        {anime && (
          <mask
            id={masque}
            maskUnits="userSpaceOnUse"
            x="-20"
            y="-20"
            width="560"
            height="190"
          >
            <path
              d={ZIGZAG}
              pathLength={1}
              className="logo-ecriture"
              fill="none"
              stroke="#fff"
              strokeWidth={26}
              strokeLinejoin="round"
            />
          </mask>
        )}
      </defs>
      <g
        filter={`url(#${id})`}
        transform="rotate(-4 250 68)"
        fill={encre}
        style={{ fontFamily: "var(--font-logo)", fontSize: 100 }}
      >
        <g mask={anime ? `url(#${masque})` : undefined}>
          <text x="6" y="108">
            {mot1}
            <tspan fill="var(--color-or)">!</tspan>
          </text>
          <text x="260" y="120">
            {mot2}
            <tspan fill="var(--color-jaune)">!</tspan>
          </text>
        </g>
      </g>
    </svg>
  );
}
