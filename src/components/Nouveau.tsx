import { cacheLife } from "next/cache";
import { estNouveau, nombreNouveaux } from "@/lib/blog";
import { getLangue } from "@/lib/langue";

/** Pastille de notification sur « Blog » : nombre d'articles de moins de 7 jours. Recalculée toutes les heures. */
export async function PastilleBlog() {
  "use cache";
  cacheLife("hours");
  const n = nombreNouveaux();
  if (n === 0) return null;
  const langue = await getLangue();
  return (
    <span
      aria-label={langue === "en" ? `${n} new post${n > 1 ? "s" : ""}` : `${n} nouvel${n > 1 ? "s" : ""} article${n > 1 ? "s" : ""}`}
      className="ml-1 inline-flex h-[18px] min-w-[18px] -translate-y-2 items-center justify-center rounded-full bg-or px-1 text-[11px] font-bold leading-none text-white"
    >
      {n}
    </span>
  );
}

/** Étiquette « Nouveau » sur un article publié il y a moins de 7 jours. */
export async function EtiquetteNouveau({ date }: { date: string }) {
  "use cache";
  cacheLife("hours");
  if (!estNouveau(date)) return null;
  const langue = await getLangue();
  return (
    <span className="rounded-full bg-jaune px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-brun">
      {langue === "en" ? "New" : "Nouveau"}
    </span>
  );
}
