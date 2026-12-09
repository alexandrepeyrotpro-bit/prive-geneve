"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Menu mobile (balise details) qui se ferme quand on touche ailleurs sur l'écran,
 * quand on choisit un lien, ou avec la touche Échap (Alexandre, 9 déc. 2026).
 */
export function MenuMobile({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const fermer = (e: Event) => {
      const menu = ref.current;
      if (!menu?.open) return;
      const cible = e.target as Node;
      if (e.type === "keydown") {
        if ((e as KeyboardEvent).key === "Escape") menu.open = false;
        return;
      }
      // Toucher hors du menu ferme tout de suite ; un lien du menu ferme au clic (après la navigation lancée).
      if (!menu.contains(cible)) menu.open = false;
      else if (e.type === "click" && cible instanceof Element && cible.closest("a")) menu.open = false;
    };
    document.addEventListener("pointerdown", fermer);
    document.addEventListener("click", fermer);
    document.addEventListener("keydown", fermer);
    return () => {
      document.removeEventListener("pointerdown", fermer);
      document.removeEventListener("click", fermer);
      document.removeEventListener("keydown", fermer);
    };
  }, []);
  return (
    <details ref={ref} className={className}>
      {children}
    </details>
  );
}
