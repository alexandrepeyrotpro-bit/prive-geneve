import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { BoutonCopier } from "@/components/Finitions";
import { ConnexionAdmin } from "@/components/ConnexionAdmin";
import { regenererLien, seDeconnecter } from "@/app/espace-actions";
import { estAdminConnecte } from "@/lib/admin";
import {
  ADMIN,
  dernieresDemandes,
  demandesDuLieu,
  jetonsDesLieux,
  lieuDuJeton,
  statsParLieu,
  statsParMois,
  type DemandeRecue,
} from "@/lib/espace";
import { occasionLabel } from "@/lib/occasions";
import { getVenue, VENUES } from "@/lib/venues";
import { MARQUE } from "@/lib/marque";
import { SITE_URL } from "@/lib/site";

/**
 * Espace restaurants (13 déc. 2026) : chaque lieu voit les vues de sa fiche, les clics sur
 * « Demander une offre » et les demandes reçues. Accès par lien privé, sans mot de passe.
 */
/** Un exemple pour la construction ; les vrais jetons sont servis à la demande. */
export function generateStaticParams() {
  return [{ jeton: "exemple" }];
}

export const metadata: Metadata = {
  title: "Votre espace",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

/** Les compteurs de vues et de clics tournent depuis la mise en ligne de l'espace. */
const DEBUT_COMPTAGE = "13 décembre 2026";
const JOUR = 24 * 3600 * 1000;

const fmtDate = new Intl.DateTimeFormat("fr-CH", { timeZone: "Europe/Zurich", day: "numeric", month: "short", year: "numeric" });
const fmtMois = new Intl.DateTimeFormat("fr-CH", { timeZone: "UTC", month: "long", year: "numeric" });

function nomMois(mois: string) {
  const texte = fmtMois.format(new Date(`${mois}-01T12:00:00Z`));
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

function depuis30Jours() {
  return new Date(Date.now() - 30 * JOUR);
}

export default function Espace({ params, searchParams }: PageProps<"/[lang]/espace/[jeton]">) {
  return (
    <Suspense fallback={<section className="min-h-[70vh] bg-creme" />}>
      <ContenuEspace params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ContenuEspace({
  params,
  searchParams,
}: Pick<PageProps<"/[lang]/espace/[jeton]">, "params" | "searchParams">) {
  // Chiffres en direct : jamais mis en cache.
  await connection();
  const { jeton } = await params;
  const lieu = await lieuDuJeton(jeton);
  if (!lieu) notFound();
  if (lieu === ADMIN) {
    if (!(await estAdminConnecte())) {
      const { connexion } = await searchParams;
      return <PageConnexion espace={jeton} expiree={connexion === "expiree"} />;
    }
    return <VueAdmin espace={jeton} />;
  }
  const venue = getVenue(lieu);
  if (!venue) notFound();

  const [demandes, stats30] = await Promise.all([demandesDuLieu(lieu), statsParLieu(depuis30Jours())]);
  const mois = await statsParMois(lieu, demandes);
  const total = mois.reduce(
    (t, m) => ({ vues: t.vues + m.vues, clics: t.clics + m.clics, apparitions: t.apparitions + m.apparitions }),
    { vues: 0, clics: 0, apparitions: 0 },
  );
  const limite = depuis30Jours().toISOString();
  const demandes30 = demandes.filter((d) => d.created_at >= limite);

  return (
    <section className="bg-creme">
      <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-10 px-4 py-14 sm:px-8 lg:py-20">
        <header className="flex flex-col gap-3">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-or">Espace restaurant</p>
          <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">{venue.nom}</h1>
          <p className="max-w-[640px] text-[16px] text-texte-doux">
            Ce que votre fiche {MARQUE} vous apporte : combien de personnes la regardent, combien cliquent sur
            « Demander une offre », et les demandes qui vous sont transmises.
          </p>
          <Link href={`/lieux/${venue.slug}`} className="w-fit text-[14px] font-semibold text-brun underline underline-offset-4">
            Voir ma fiche
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tuile titre="Proposé dans les recherches" valeur={stats30[lieu]?.apparitions ?? 0} total={total.apparitions} />
          <Tuile titre="Vues de votre fiche" valeur={stats30[lieu]?.vues ?? 0} total={total.vues} />
          <Tuile titre="Clics « Demander une offre »" valeur={stats30[lieu]?.clics ?? 0} total={total.clics} />
          <Tuile titre="Demandes reçues" valeur={demandes30.length} total={demandes.length} />
        </div>

        <section className="flex flex-col gap-4">
          <h2 className="text-[24px] font-bold text-brun">Mois par mois</h2>
          {mois.length === 0 ? (
            <p className="text-[15px] text-texte-doux">Pas encore de chiffres : ils apparaîtront dès la première visite de votre fiche.</p>
          ) : (
            <div className="overflow-x-auto rounded-[20px] bg-brun-nuit shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]">
              <table className="w-full text-left text-[15px]">
                <thead className="text-[13px] text-etiquette">
                  <tr>
                    <th className="px-3 py-4 sm:px-5 font-semibold">Mois</th>
                    <th className="px-3 py-4 sm:px-5 text-right font-semibold">Proposé</th>
                    <th className="px-3 py-4 sm:px-5 text-right font-semibold">Vues</th>
                    <th className="px-3 py-4 sm:px-5 text-right font-semibold">Clics</th>
                    <th className="px-3 py-4 sm:px-5 text-right font-semibold">Demandes</th>
                  </tr>
                </thead>
                <tbody className="text-brun">
                  {mois.map((m) => (
                    <tr key={m.mois} className="odd:bg-white/[0.03]">
                      <td className="px-3 py-3 sm:px-5">{nomMois(m.mois)}</td>
                      <td className="px-3 py-3 sm:px-5 text-right tabular-nums">{m.apparitions}</td>
                      <td className="px-3 py-3 sm:px-5 text-right tabular-nums">{m.vues}</td>
                      <td className="px-3 py-3 sm:px-5 text-right tabular-nums">{m.clics}</td>
                      <td className="px-3 py-3 sm:px-5 text-right tabular-nums">{m.demandes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="text-[13px] text-etiquette">
            Comptés depuis le {DEBUT_COMPTAGE}. Proposé = votre établissement est apparu dans les résultats d&apos;un
            client qui a choisi ses critères (type de cuisine, recherche). Une vue = une visite de votre fiche (un
            rechargement ne compte pas deux fois).
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-[24px] font-bold text-brun">Demandes reçues</h2>
          {demandes.length === 0 ? (
            <p className="text-[15px] text-texte-doux">Aucune demande pour l&apos;instant.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {demandes.slice(0, 50).map((d) => (
                <LigneDemande key={`${d.provenance}-${d.id}`} d={d} />
              ))}
            </ul>
          )}
          <p className="text-[13px] text-etiquette">
            « Vous a choisi » : le client a écrit à votre établissement seul. « Envoyée à N restaurants » : le client a
            envoyé sa demande aux restaurants qui correspondaient à ses critères, dont le vôtre.
          </p>
        </section>
      </div>
    </section>
  );
}

function Tuile({ titre, valeur, total }: { titre: string; valeur: number; total: number }) {
  return (
    <div className="flex flex-col gap-2 rounded-[20px] bg-brun-nuit p-6 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]">
      <p className="text-[14px] font-semibold text-texte-doux">{titre}</p>
      <p className="font-[family-name:var(--font-anton)] text-[48px] leading-none text-brun tabular-nums">{valeur}</p>
      <p className="text-[13px] text-etiquette">30 derniers jours · {total} au total</p>
    </div>
  );
}

function LigneDemande({ d }: { d: DemandeRecue }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] bg-sable px-5 py-4">
      <div className="flex flex-col gap-1">
        <span className="text-[16px] font-semibold text-brun">
          {occasionLabel(d.occasion) ?? d.occasion} · {d.invites} invités
        </span>
        <span className="text-[14px] text-texte-doux">
          Reçue le {fmtDate.format(new Date(d.created_at))} · Événement{" "}
          {d.date_evenement ? `le ${fmtDate.format(new Date(`${d.date_evenement}T12:00:00Z`))}` : "à une date à définir"}
        </span>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-[13px] font-semibold ${
          d.provenance === "directe" ? "bg-or/20 text-or" : "bg-jaune/15 text-jaune"
        }`}
      >
        {d.provenance === "directe"
          ? "Vous a choisi"
          : d.provenance === "groupee"
            ? `Envoyée à ${d.nbLieux} restaurants`
            : `Via ${MARQUE}`}
      </span>
    </li>
  );
}

function PageConnexion({ espace, expiree }: { espace: string; expiree: boolean }) {
  return (
    <section className="bg-creme">
      <div className="mx-auto flex min-h-[60vh] w-full max-w-[640px] flex-col justify-center gap-5 px-4 py-16 sm:px-8">
        <p className="text-[13px] font-semibold uppercase tracking-wide text-or">Espace {MARQUE} · admin</p>
        <h1 className="text-[32px] font-bold text-brun sm:text-[40px]">Connexion</h1>
        <p className="text-[16px] text-texte-doux">
          Pour entrer, recevez un lien de connexion à usage unique sur contact@tchintchin.ch. Vous restez ensuite
          connecté 30 jours sur cet appareil.
        </p>
        <ConnexionAdmin espace={espace} expiree={expiree} />
      </div>
    </section>
  );
}

/** Vue d'ensemble de Tchintchin : chiffres de chaque lieu et lien privé à envoyer à chacun. */
async function VueAdmin({ espace }: { espace: string }) {
  const limite = depuis30Jours();
  const [jetons, stats, demandes] = await Promise.all([jetonsDesLieux(), statsParLieu(limite), dernieresDemandes(200)]);
  const iso = limite.toISOString();
  const recentes = demandes.filter((d) => d.created_at >= iso);
  const demandesPar = (slug: string) =>
    recentes.filter((d) => (d.lieu ?? "").split(",").includes(slug) || d.transmissions.some((t) => t.lieu === slug)).length;
  const nom = (slug: string) => getVenue(slug)?.nom ?? slug;
  const lieux = [...VENUES].sort((a, b) => Number(!!b.partenaire) - Number(!!a.partenaire) || a.nom.localeCompare(b.nom));

  return (
    <section className="bg-creme">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-10 px-4 py-14 sm:px-8 lg:py-20">
        <header className="flex flex-col gap-3">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-or">Espace {MARQUE} · admin</p>
          <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">Tous les lieux</h1>
          <p className="max-w-[680px] text-[16px] text-texte-doux">
            Chiffres des 30 derniers jours. Copiez le lien d&apos;un lieu pour le lui envoyer : il ouvre son espace,
            sans mot de passe. Si un lien a circulé, « Nouveau lien » le remplace : l&apos;ancien ne marche plus.
          </p>
          <form action={seDeconnecter}>
            <input type="hidden" name="espace" value={espace} />
            <button type="submit" className="text-[14px] font-semibold text-texte-doux underline underline-offset-4">
              Se déconnecter
            </button>
          </form>
        </header>

        <div className="overflow-x-auto rounded-[20px] bg-brun-nuit shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]">
          <table className="w-full min-w-[760px] text-left text-[15px]">
            <thead className="text-[13px] text-etiquette">
              <tr>
                <th className="px-5 py-4 font-semibold">Lieu</th>
                <th className="px-5 py-4 text-right font-semibold">Proposé</th>
                <th className="px-5 py-4 text-right font-semibold">Vues</th>
                <th className="px-5 py-4 text-right font-semibold">Clics</th>
                <th className="px-5 py-4 text-right font-semibold">Demandes</th>
                <th className="px-5 py-4 font-semibold">Espace</th>
              </tr>
            </thead>
            <tbody className="text-brun">
              {lieux.map((v) => (
                <tr key={v.slug} className="odd:bg-white/[0.03]">
                  <td className="px-5 py-3">
                    {v.nom}
                    {v.partenaire ? <span className="ml-2 text-[12px] font-semibold text-jaune">partenaire</span> : null}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums">{stats[v.slug]?.apparitions ?? 0}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{stats[v.slug]?.vues ?? 0}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{stats[v.slug]?.clics ?? 0}</td>
                  <td className="px-5 py-3 text-right tabular-nums">{demandesPar(v.slug)}</td>
                  <td className="px-5 py-3">
                    {jetons[v.slug] ? (
                      <span className="flex gap-3 text-[14px]">
                        <Link href={`/espace/${jetons[v.slug]}`} className="font-semibold underline underline-offset-4">
                          Ouvrir
                        </Link>
                        <BoutonCopier
                          texte={`${SITE_URL}/espace/${jetons[v.slug]}`}
                          libelle="Copier le lien"
                          libelleCopie="Copié"
                          className="font-semibold underline underline-offset-4"
                        />
                        <form action={regenererLien}>
                          <input type="hidden" name="espace" value={espace} />
                          <input type="hidden" name="lieu" value={v.slug} />
                          <button type="submit" className="font-semibold text-texte-doux underline underline-offset-4">
                            Nouveau lien
                          </button>
                        </form>
                      </span>
                    ) : (
                      <span className="text-etiquette">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="flex flex-col gap-4">
          <h2 className="text-[24px] font-bold text-brun">Dernières demandes et à qui elles vont</h2>
          <ul className="flex flex-col gap-3">
            {demandes.slice(0, 50).map((d) => {
              const directs = (d.lieu ?? "").split(",").filter(Boolean);
              return (
                <li key={d.id} className="flex flex-col gap-1 rounded-[16px] bg-sable px-5 py-4">
                  <span className="text-[16px] font-semibold text-brun">
                    {d.prenom} {d.nom} · {occasionLabel(d.occasion) ?? d.occasion} · {d.invites} invités
                  </span>
                  <span className="text-[14px] text-texte-doux">
                    {fmtDate.format(new Date(d.created_at))} ·{" "}
                    {directs.length > 0
                      ? `Depuis la fiche : ${directs.map(nom).join(", ")}`
                      : d.transmissions.length > 0
                        ? `Transmise à : ${d.transmissions.map((t) => nom(t.lieu)).join(", ")}`
                        : "Aucun lieu (demande d'avant le 13 déc.)"}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </section>
  );
}
