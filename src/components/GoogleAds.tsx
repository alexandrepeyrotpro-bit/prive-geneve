"use client";

import Script from "next/script";
import { useEffect } from "react";
import { CONVERSION_DEMANDE, GOOGLE_ADS_ID } from "@/lib/google-ads";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Balise Google Ads (gtag.js), chargée après l'affichage de la page. */
export function BaliseGoogleAds() {
  if (!GOOGLE_ADS_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-ads" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GOOGLE_ADS_ID}');`}
      </Script>
    </>
  );
}

/** Compte une conversion « Demande envoyée » une seule fois, à l'affichage du message de succès. */
export function SuiviConversion() {
  useEffect(() => {
    if (!GOOGLE_ADS_ID || !CONVERSION_DEMANDE) return;
    window.gtag?.("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${CONVERSION_DEMANDE}` });
  }, []);
  return null;
}
