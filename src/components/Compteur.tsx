"use client";

import Link from "next/link";
import { useEffect, type ComponentProps } from "react";

/** Statistiques des fiches pour l'espace restaurants (voir src/app/api/stat/route.ts). */
function envoyer(lieu: string, type: "vue" | "clic_devis") {
  try {
    const corps = JSON.stringify({ lieu, type });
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
