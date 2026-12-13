import { getVenue } from "@/lib/venues";
import { supabase } from "@/lib/supabase";

/**
 * Compteur des fiches (13 déc. 2026) : une « vue » par visite et par fiche, et chaque clic sur
 * « Demander une offre », et les apparitions dans les résultats d'une recherche. Appelé par src/components/Compteur.tsx (navigator.sendBeacon).
 * Les robots connus sont ignorés ; la plupart n'exécutent de toute façon pas le JavaScript.
 */
const ROBOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|vercel/i;

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || ROBOTS.test(ua)) return new Response(null, { status: 204 });

  let corps: { lieu?: unknown; lieux?: unknown; type?: unknown };
  try {
    corps = JSON.parse(await request.text());
  } catch {
    return new Response(null, { status: 400 });
  }
  const { type } = corps;
  // « apparition » : plusieurs lieux d'un coup (résultats d'une recherche sur /lieux).
  const lieux = [...new Set(Array.isArray(corps.lieux) ? corps.lieux : [corps.lieu])]
    .filter((l): l is string => typeof l === "string" && !!getVenue(l))
    .slice(0, 50);
  if (lieux.length === 0 || (type !== "vue" && type !== "clic_devis" && type !== "apparition")) {
    return new Response(null, { status: 400 });
  }
  try {
    const res = await supabase("statistiques", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(lieux.map((lieu) => ({ lieu, type }))),
    });
    if (res && !res.ok) console.error(`[stat] refusé (${res.status}) : ${await res.text()}`);
  } catch (err) {
    console.error("[stat]", err);
  }
  return new Response(null, { status: 204 });
}
