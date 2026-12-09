"use client";

import { useEffect, useRef } from "react";
import { cheminAutreLangue, type Langue } from "@/lib/i18n";

/**
 * Lien FR/EN vers la même page dans l'autre langue.
 * Rendu côté serveur vers l'accueil de l'autre langue, puis l'adresse exacte est
 * calculée dans le navigateur (le chemin réel n'est connu qu'une fois la page chargée).
 */
export function ChoixLangue({ langue, className = "" }: { langue: Langue; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.href = cheminAutreLangue(window.location.pathname) + window.location.search;
    }
  }, []);
  const autre = langue === "en" ? "fr" : "en";
  return (
    <a
      ref={ref}
      href={autre === "en" ? "/en" : "/"}
      hrefLang={autre}
      lang={autre}
      className={className}
      aria-label={autre === "en" ? "English version" : "Version française"}
    >
      <span aria-hidden className={langue === "fr" ? "font-bold" : "opacity-60"}>FR</span>
      <span aria-hidden className="opacity-40"> / </span>
      <span aria-hidden className={langue === "en" ? "font-bold" : "opacity-60"}>EN</span>
    </a>
  );
}
