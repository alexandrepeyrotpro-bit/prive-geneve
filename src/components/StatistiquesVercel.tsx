"use client";

import { Analytics } from "@vercel/analytics/next";

/** Vercel Analytics, sans les liens privés de l'espace restaurants (le jeton est masqué). */
export function StatistiquesVercel() {
  return (
    <Analytics
      beforeSend={(e) => ({ ...e, url: e.url.replace(/\/espace\/[^/?#]+/, "/espace/[prive]").replace(/([?&])code=[^&#]+/, "$1code=[prive]") })}
    />
  );
}
