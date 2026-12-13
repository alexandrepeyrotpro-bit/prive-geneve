import "server-only";
import { lire, supabase } from "@/lib/supabase";
import { VENUES } from "@/lib/venues";

/**
 * Données de l'espace restaurants (13 déc. 2026) : /espace/<jeton>.
 * Chaque restaurant a un jeton privé (table acces_espace) ; le jeton du lieu « admin » ouvre
 * la vue d'ensemble de Tchintchin, avec les liens de tous les restaurants.
 */
export const ADMIN = "admin";

export type DemandeRecue = {
  id: number;
  created_at: string;
  occasion: string;
  invites: number;
  date_evenement: string | null;
  /** directe : le client a choisi ce lieu seul ; groupee : envoyée à plusieurs lieux qui correspondaient ; tchintchin : ancien routage. */
  provenance: "directe" | "groupee" | "tchintchin";
  /** Nombre de lieux qui ont reçu la même demande. */
  nbLieux: number;
};

export type MoisStats = { mois: string; vues: number; clics: number; apparitions: number; demandes: number };
export type Stats = { vues: number; clics: number; apparitions: number };

export async function lieuDuJeton(jeton: string): Promise<string | null> {
  if (!/^[a-f0-9]{32}$/.test(jeton)) return null;
  const lignes = await lire<{ lieu: string }[]>(`acces_espace?jeton=eq.${jeton}&select=lieu`);
  return lignes?.[0]?.lieu ?? null;
}

/** Liens privés de tous les lieux (créés au besoin). */
export async function jetonsDesLieux(): Promise<Record<string, string>> {
  const existants = (await lire<{ lieu: string; jeton: string }[]>("acces_espace?select=lieu,jeton")) ?? [];
  const connus = new Set(existants.map((e) => e.lieu));
  const manquants = VENUES.map((v) => v.slug).filter((s) => !connus.has(s));
  if (manquants.length > 0) {
    const res = await supabase("acces_espace", {
      method: "POST",
      headers: { Prefer: "return=representation,resolution=ignore-duplicates" },
      body: JSON.stringify(manquants.map((lieu) => ({ lieu }))),
    });
    if (res?.ok) existants.push(...((await res.json()) as { lieu: string; jeton: string }[]));
  }
  return Object.fromEntries(existants.map((e) => [e.lieu, e.jeton]));
}

type LigneDemande = Omit<DemandeRecue, "provenance" | "nbLieux"> & { lieu?: string | null };
const CHAMPS = "id,created_at,occasion,invites,date_evenement";

/** Demandes reçues par un lieu : celles faites depuis sa fiche + les demandes générales qui lui ont été transmises. */
export async function demandesDuLieu(lieu: string): Promise<DemandeRecue[]> {
  const [directes, transmises] = await Promise.all([
    lire<LigneDemande[]>(`demandes?select=${CHAMPS},lieu&lieu=ilike.*${lieu}*&order=created_at.desc&limit=1000`),
    lire<{ demandes: LigneDemande | null }[]>(
      `transmissions?lieu=eq.${lieu}&select=demandes(${CHAMPS})&order=created_at.desc&limit=1000`,
    ),
  ]);
  const toutes: DemandeRecue[] = [
    // « le-patio » ne doit pas compter les demandes de « le-patio-private » : on compare les slugs exacts.
    ...(directes ?? [])
      .filter((d) => (d.lieu ?? "").split(",").includes(lieu))
      .map((d) => {
        const nbLieux = (d.lieu ?? "").split(",").filter(Boolean).length;
        return {
          id: d.id,
          created_at: d.created_at,
          occasion: d.occasion,
          invites: d.invites,
          date_evenement: d.date_evenement,
          provenance: nbLieux > 1 ? ("groupee" as const) : ("directe" as const),
          nbLieux,
        };
      }),
    ...(transmises ?? []).flatMap((t) => (t.demandes ? [{ ...t.demandes, provenance: "tchintchin" as const, nbLieux: 0 }] : [])),
  ];
  return toutes.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/** Mois (AAAA-MM) d'une date, à l'heure de Genève. */
export function moisDe(date: string | Date): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit" }).format(
    new Date(date),
  );
}

export async function statsParMois(lieu: string, demandes: DemandeRecue[]): Promise<MoisStats[]> {
  const lignes =
    (await lire<({ mois: string } & Stats)[]>("rpc/stats_par_mois", {
      method: "POST",
      body: JSON.stringify({ p_lieu: lieu }),
    })) ?? [];
  const parMois = new Map<string, MoisStats>();
  for (const l of lignes) {
    const mois = l.mois.slice(0, 7);
    parMois.set(mois, { mois, vues: Number(l.vues), clics: Number(l.clics), apparitions: Number(l.apparitions ?? 0), demandes: 0 });
  }
  for (const d of demandes) {
    const mois = moisDe(d.created_at);
    const m = parMois.get(mois) ?? { mois, vues: 0, clics: 0, apparitions: 0, demandes: 0 };
    m.demandes += 1;
    parMois.set(mois, m);
  }
  return [...parMois.values()].sort((a, b) => b.mois.localeCompare(a.mois));
}

/** Vues et clics de tous les lieux depuis une date. */
export async function statsParLieu(depuis: Date): Promise<Record<string, Stats>> {
  const lignes =
    (await lire<({ lieu: string } & Stats)[]>("rpc/stats_par_lieu", {
      method: "POST",
      body: JSON.stringify({ p_depuis: depuis.toISOString() }),
    })) ?? [];
  return Object.fromEntries(lignes.map((l) => [l.lieu, { vues: Number(l.vues), clics: Number(l.clics), apparitions: Number(l.apparitions ?? 0) }]));
}

export type DemandeAdmin = LigneDemande & {
  prenom: string;
  nom: string;
  source: string | null;
  transmissions: { lieu: string }[];
};

/** Dernières demandes, avec les lieux à qui elles ont été transmises (vue admin). */
export async function dernieresDemandes(limite = 100): Promise<DemandeAdmin[]> {
  return (
    (await lire<DemandeAdmin[]>(
      `demandes?select=${CHAMPS},lieu,prenom,nom,source,transmissions(lieu)&order=created_at.desc&limit=${limite}`,
    )) ?? []
  );
}
