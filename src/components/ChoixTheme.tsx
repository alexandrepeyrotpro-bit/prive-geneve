"use client";

import { useSyncExternalStore } from "react";

/**
 * Mode clair au choix (validé par Alexandre le 13 déc. 2026) : l'ardoise sombre reste par défaut,
 * ce bouton bascule sur un fond crème. Le choix est gardé dans localStorage (pas de cookie) et
 * appliqué avant l'affichage par le script de src/app/[lang]/layout.tsx (pas de flash).
 */
export const CLE_THEME = "tchin-theme";

/** Script exécuté dans <head> avant l'affichage : remet le thème choisi lors d'une visite précédente. */
export const SCRIPT_THEME = `try{if(localStorage.getItem("${CLE_THEME}")==="clair")document.documentElement.classList.add("clair")}catch(e){}`;

const abonnes = new Set<() => void>();
function abonner(f: () => void) {
  abonnes.add(f);
  return () => abonnes.delete(f);
}

export function ChoixTheme({ langue, className = "" }: { langue: "fr" | "en"; className?: string }) {
  const clair = useSyncExternalStore(
    abonner,
    () => document.documentElement.classList.contains("clair"),
    () => false,
  );
  const t = (fr: string, en: string) => (langue === "en" ? en : fr);
  const libelle = clair ? t("Passer en mode ardoise (sombre)", "Switch to dark mode") : t("Passer en mode clair", "Switch to light mode");
  return (
    <button
      type="button"
      onClick={() => {
        const html = document.documentElement;
        const suivant = !html.classList.contains("clair");
        html.classList.toggle("clair", suivant);
        try {
          localStorage.setItem(CLE_THEME, suivant ? "clair" : "ardoise");
        } catch {}
        abonnes.forEach((f) => f());
      }}
      aria-label={libelle}
      title={libelle}
      className={`inline-flex items-center gap-2 ${className}`}
    >
      {clair ? (
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
      <span className="lg:sr-only">{clair ? t("Mode ardoise", "Dark mode") : t("Mode clair", "Light mode")}</span>
    </button>
  );
}
