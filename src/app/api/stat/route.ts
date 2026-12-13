import { getVenue } from "@/lib/venues";
import { supabase } from "@/lib/supabase";

/**
 * Compteur des fiches (13 déc. 2026) : une « vue » par visite et par fiche, et chaque clic sur
 * « Demander une offre ». Appelé par src/components/Compteur.tsx (navigator.sendBeacon).
 * Les robots connus sont ignorés ; la plupart n'exécutent de toute façon pas le JavaScript.
 */
const ROBOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|vercel/i;

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || ROBOTS.test(ua)) return new Response(null, { status: 204 });

  let corps: { lieu?: unknown; type?: unknown };
  try {
    corps = JSON.parse(await request.text());
  } catch {
    return new Response(null, { status: 400 });
  }
  const { lieu, type } = corps;
  if (typeof lieu !== "string" || !getVenue(lieu) || (type !== "vue" && type !== "clic_devis")) {
    return new Response(null, { status: 400 });
  }
  try {
    const res = await supabase("statistiques", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ lieu, type }),
    });
    if (res && !res.ok) console.error(`[stat] refusé (${res.status}) : ${await res.text()}`);
  } catch (err) {
    console.error("[stat]", err);
  }
  return new Response(null, { status: 204 });
}
