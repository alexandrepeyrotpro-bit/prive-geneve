"use client";

import Link from "next/link";
import { useEffect, type ComponentProps } from "react";

/** Statistiques des fiches pour l'espace restaurants (voir src/app/api/stat/route.ts). */
function envoyer(lieu: string | string[], type: "vue" | "clic_devis" | "apparition") {
  try {
    const corps = JSON.stringify(Array.isArray(lieu) ? { lieux: lieu, type } : { lieu, type });
    if (!navigator.sendBeacon?.("/api/stat", new Blob([corps], { type: "text/plain" }))) {
      fetch("/api/stat", { method: "POST", body: corps, keepalive: true }).catch(() => {});
    }
  } catch {}
}

/** Compte une vue de la fiche, une seule fois par visite (onglet) : un rechargement ne recompte pas. */
export function CompteurVue({ lieu }: { lieu: string }) {
  useEffect(() => {
    const cle = `tchin-vue-${lieu}`;
    try {
      if (sessionStorage.getItem(cle)) return;
      sessionStorage.setItem(cle, "1");
    } catch {}
    envoyer(lieu, "vue");
  }, [lieu]);
  return null;
}

/** Bouton « Demander une offre » d'une fiche : compte le clic puis ouvre le formulaire. */
export function LienDevis({ lieu, onClick, ...props }: ComponentProps<typeof Link> & { lieu: string }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        envoyer(lieu, "clic_devis");
        onClick?.(e);
      }}
    />
  );
}

/**
 * Lieux proposés au client après qu'il a saisi des critères (filtre de cuisine ou recherche sur /lieux) :
 * chaque lieu affiché compte une « apparition », une fois par visite et par recherche.
 */
export function CompteurApparitions({ lieux, criteres }: { lieux: string[]; criteres: string }) {
  const liste = lieux.join(",");
  useEffect(() => {
    if (!criteres || !liste) return;
    const cle = `tchin-apparition-${criteres}`;
    // Petit délai : on ne compte que la liste que le client a eu le temps de voir, pas chaque case cochée en passant.
    const minuteur = setTimeout(() => {
      try {
        if (sessionStorage.getItem(cle)) return;
        sessionStorage.setItem(cle, "1");
      } catch {}
      envoyer(liste.split(","), "apparition");
    }, 1500);
    return () => clearTimeout(minuteur);
  }, [liste, criteres]);
  return null;
}
