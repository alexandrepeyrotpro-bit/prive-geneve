"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Suivi des sources (UTM), 12 déc. 2026 : à l'arrivée sur le site, on garde pour la visite
 * les paramètres utm_* (ou, à défaut, le site d'où vient le visiteur) dans sessionStorage
 * (pas de cookie, donc pas de bandeau à afficher). Les formulaires les envoient avec la demande.
 */
const CLE = "tchin-suivi";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function resumeArrivee(): string | null {
  const p = new URLSearchParams(window.location.search);
  const utm = PARAMS.map((k) => [k.replace("utm_", ""), p.get(k)?.trim()] as const).filter(([, v]) => v);
  if (utm.length > 0) return utm.map(([k, v]) => `${k}=${v}`).join(" ");
  if (p.get("gclid") || p.get("gbraid") || p.get("wbraid")) return "source=google-ads";
  if (p.get("fbclid")) return "source=facebook-instagram";
  if (document.referrer) {
    try {
      const hote = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (hote && hote !== window.location.hostname.replace(/^www\./, "")) return `ref=${hote}`;
    } catch {}
  }
  return null;
}

/** À placer une fois dans la mise en page : note la source d'arrivée de la visite. */
export function SuiviSources() {
  useEffect(() => {
    try {
      const arrivee = resumeArrivee();
      // Les UTM d'un nouveau lien gagnent ; un simple référent ne remplace pas une campagne déjà notée.
      if (arrivee && (arrivee.startsWith("ref=") ? !sessionStorage.getItem(CLE) : true)) {
        sessionStorage.setItem(CLE, arrivee.slice(0, 300));
      }
    } catch {}
  }, []);
  return null;
}

/** Champ caché d'un formulaire : la source de la visite (vide si arrivée directe). */
export function ChampSuivi() {
  const valeur = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return sessionStorage.getItem(CLE) ?? "";
      } catch {
        return "";
      }
    },
    () => "",
  );
  return <input type="hidden" name="suivi" value={valeur} />;
}
