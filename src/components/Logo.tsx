import { LOGO, MARQUE } from "@/lib/marque";

/**
 * Logo « Tchin ! Tchin ! » : Anton en capitales, penché, premier mot tomate,
 * second mot jaune, ombre décalée (noire sur fond clair comme sur fond sombre).
 */
export function Logo({ sombre = false, className = "" }: { sombre?: boolean; className?: string }) {
  const ombre = sombre ? "#000000" : "var(--color-brun)"; // noir, plus de violet
  return (
    <span
      aria-label={MARQUE}
      className={`inline-flex -rotate-[4deg] gap-[0.22em] font-logo leading-none uppercase ${className}`}
    >
      <span aria-hidden="true" className="text-or" style={{ textShadow: `0.07em 0.07em 0 ${ombre}` }}>
        {LOGO[0]}
      </span>
      <span
        aria-hidden="true"
        className="translate-y-[0.12em] text-jaune"
        style={{ textShadow: `0.07em 0.07em 0 ${ombre}` }}
      >
        {LOGO[1]}
      </span>
    </span>
  );
}
