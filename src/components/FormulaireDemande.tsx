"use client";

import { useActionState, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { dateMinimaleEvenement } from "@/lib/dates";
import Link from "next/link";
import { envoyerDemande, type EtatFormulaire } from "@/app/actions";
import { AFFICHER_ANIMATIONS, ANIMATIONS, BESOINS, BOISSONS, BUDGETS, FORMATS, PRIVATISATIONS, REGIMES, CUISINES_DEMANDE, OCCASIONS, OCCASIONS_FORMULAIRE, OCCASION_AUTRE, TYPES_ETABLISSEMENT, ZONES, libelle } from "@/lib/occasions";
import { lien, tr, type Langue } from "@/lib/i18n";
import { BoutonEnvoi, Champ, ChampPiege, classeSaisie, useFocusErreur, useFocusSucces } from "./champs";
import { ChampSuivi } from "./Suivi";
import { MARQUE } from "@/lib/marque";
import { CompteurApparitions } from "./Compteur";
import { lieuxCorrespondants, type Criteres, type LieuCritere } from "@/lib/routage";

export type ValeursDemande = Partial<
  Record<"occasion" | "date" | "invites" | "budget" | "lieu" | "source", string>
>;

const ETAT_INITIAL: EtatFormulaire = { statut: "initial" };

export function FormulaireDemande({
  initial,
  lieux,
  langue = "fr",
}: {
  initial: ValeursDemande;
  langue?: Langue;
  /** Lieux (version légère) : nom du lieu fixé, et liste des restaurants qui correspondent aux critères. */
  lieux?: LieuCritere[];
}) {
  const [etat, action, enCours] = useActionState(envoyerDemande, ETAT_INITIAL);
  const [dateInconnue, setDateInconnue] = useState(false);
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const refForm = useFocusErreur(etat.cle);
  const refSucces = useFocusSucces(etat.statut === "succes");
  const [criteres, setCriteres] = useState<Criteres>(() => criteresDe(initial, etat.valeurs));
  /** Cases que le client a cochées ou décochées lui-même dans la liste des restaurants (le reste suit le choix par défaut). */
  const [choixManuels, setChoixManuels] = useState<Record<string, boolean>>({});

  // Brouillon : ce que le client a saisi le suit s'il ouvre la fiche d'un restaurant (même onglet, sans cookie).
  useEffect(() => {
    const form = refForm.current;
    if (!form) return;
    try {
      const brouillon = JSON.parse(sessionStorage.getItem(CLE_BROUILLON) ?? "{}") as Record<string, string>;
      for (const [nom, valeur] of Object.entries(brouillon)) {
        const champ = form.elements.namedItem(nom);
        if ((champ instanceof HTMLInputElement && champ.type !== "checkbox" && champ.type !== "hidden") || champ instanceof HTMLSelectElement || champ instanceof HTMLTextAreaElement) {
          if (!champ.value) champ.value = valeur;
        }
      }
      setCriteres(lireCriteres(form));
    } catch {}
  }, [refForm, etat.cle]);

  if (etat.statut === "succes") {
    return (
      <div ref={refSucces} tabIndex={-1} role="status" className="flex scroll-mt-28 flex-col items-start gap-4 rounded-[24px] bg-creme p-8 shadow-sm outline-none">
        <span className="text-[48px] font-bold text-or">✓</span>
        <h2 className="text-[26px] font-bold text-brun">{t("C'est parti !", "Here we go!")}</h2>
        <p className="max-w-[560px] text-[16px] text-texte-doux">
          {t(
            "Les lieux sont en train de dresser la table (dans leur tête, pour l'instant). Votre demande part aux restaurants que vous avez choisis, et vous recevez leurs offres par e-mail ou par téléphone.",
            "The venues are already setting the table (in their heads, for now). Your request goes to the restaurants you picked, and their offers reach you by email or phone.",
          )}
        </p>
        <Link href={lien(langue, "/lieux")} className="text-[15px] font-semibold text-brun underline underline-offset-4">
          {t("Découvrir les lieux en attendant", "Browse the venues while you wait")}
        </Link>
      </div>
    );
  }

  const v = { ...initial, ...etat.valeurs } as Record<string, string | undefined>;
  const e = etat.erreurs ?? {};
  const dateMin = dateMinimaleEvenement();
  // Lieu venu d'une fiche (?lieu=…) : en tête de liste et coché, mais la demande part aussi aux autres
  // restaurants qui correspondent (14 déc. 2026 : plus de demande à un seul restaurant).
  const preferes = (initial.lieu ?? "").split(",").filter(Boolean);
  const proposes = lieux ? listeProposee(lieux, criteres, preferes) : [];
  const estCoche = (slug: string, rang: number) => choixManuels[slug] ?? rang < COCHES_PAR_DEFAUT;
  const nbCoches = proposes.filter((l, i) => estCoche(l.slug, i)).length;
  const cuisinesChoisies = (v.cuisines ?? "").split(",").filter(Boolean);
  const typesChoisis = (v.types_etablissement ?? "").split(",").filter(Boolean);
  const animationsChoisies = (v.animations ?? "").split(",").filter(Boolean);
  const regimesChoisis = (v.regimes ?? "").split(",").filter(Boolean);
  const besoinsChoisis = (v.besoins ?? "").split(",").filter(Boolean);
  const invalide = (nom: string) =>
    e[nom] ? { "aria-invalid": true, "aria-describedby": `${nom}-erreur` } : {};

  return (
    <form
      key={etat.cle ?? "initial"}
      ref={refForm}
      action={action}
      onChange={(ev) => {
        const form = ev.currentTarget;
        setCriteres(lireCriteres(form));
        sauverBrouillon(form);
      }}
      noValidate
      className="relative flex flex-col gap-8 rounded-[24px] bg-creme p-6 shadow-sm sm:p-8"
    >
      <ChampPiege />
      <input type="hidden" name="source" value={v.source ?? "page-demande"} />
      <input type="hidden" name="langue" value={langue} />
      <ChampSuivi />

      {etat.message ? (
        <p role="alert" tabIndex={-1} className="rounded-xl bg-red-950/60 px-4 py-3 text-[14px] text-red-200 outline-none">
          {etat.message}
        </p>
      ) : null}

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="mb-5 text-[20px] font-bold text-brun">{t("Votre événement", "Your event")}</legend>
        <Champ libelle={t("Occasion", "Occasion")} nom="occasion" erreur={e.occasion}>
          <select id="occasion" name="occasion" defaultValue={v.occasion ?? ""} className={classeSaisie} {...invalide("occasion")}>
            <option value="" disabled>
              {t("Choisir…", "Choose…")}
            </option>
            {OCCASIONS.map((o) => (
              <option key={o.slug} value={o.slug}>
                {libelle(o, langue)}
              </option>
            ))}
            {OCCASIONS_FORMULAIRE.map((o) => (
              <option key={o.slug} value={o.slug}>
                {libelle(o, langue)}
              </option>
            ))}
            <option value={OCCASION_AUTRE.slug}>{libelle(OCCASION_AUTRE, langue)}</option>
          </select>
        </Champ>
        <Champ libelle={t("Date", "Date")} nom="date" erreur={e.date}>
          <input
            id="date"
            name="date"
            type="date"
            min={dateMin}
            defaultValue={v.date}
            disabled={dateInconnue}
            className={`${classeSaisie} disabled:opacity-40`}
            {...invalide("date")}
          />
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <label className="flex items-center gap-2 text-[14px] text-texte-doux">
              <input
                type="checkbox"
                name="date_inconnue"
                checked={dateInconnue}
                onChange={(ev) => setDateInconnue(ev.target.checked)}
                className="size-4 accent-[#c9a876]"
              />
              {t("Je ne sais pas encore", "Not sure yet")}
            </label>
            <label className="flex items-center gap-2 text-[14px] text-texte-doux">
              <input type="checkbox" name="date_flexible" defaultChecked={v.date_flexible === "on"} className="size-4 accent-[#c9a876]" />
              {t("Mes dates sont flexibles", "My dates are flexible")}
            </label>
          </div>
        </Champ>
        <Champ libelle={t("Nombre d'invités", "Number of guests")} nom="invites" erreur={e.invites}>
          <input id="invites" name="invites" type="number" min={2} max={2000} inputMode="numeric" placeholder="40" defaultValue={v.invites} className={classeSaisie} {...invalide("invites")} />
        </Champ>
        <Champ libelle={t("Budget par personne", "Budget per person")} nom="budget" erreur={e.budget}>
          <select id="budget" name="budget" defaultValue={v.budget ?? ""} className={classeSaisie} {...invalide("budget")}>
            <option value="" disabled>
              {t("Choisir…", "Choose…")}
            </option>
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>
                {libelle(b, langue)}
              </option>
            ))}
          </select>
        </Champ>
        <ChoixMultiples
          legende={t("Type de cuisine (facultatif, plusieurs choix possibles)", "Type of cuisine (optional, pick as many as you like)")}
          nom="cuisines"
          options={CUISINES_DEMANDE}
          langue={langue}
          choisis={cuisinesChoisies}
        />
{AFFICHER_ANIMATIONS ? (
        <ChoixMultiples
          legende={t("Animations et services (facultatif, plusieurs choix possibles)", "Entertainment and extras (optional, pick as many as you like)")}
          nom="animations"
          options={ANIMATIONS}
          langue={langue}
          choisis={animationsChoisies}
        />
        ) : null}
        <ChoixMultiples
          legende={t("Type d'établissement (facultatif, plusieurs choix possibles)", "Type of venue (optional, pick as many as you like)")}
          nom="types_etablissement"
          options={TYPES_ETABLISSEMENT}
          langue={langue}
          choisis={typesChoisis}
        />
        <ChoixMultiples
          legende={t("Localisation (facultatif)", "Location (optional)")}
          nom="types_etablissement"
          options={ZONES}
          langue={langue}
          choisis={typesChoisis}
        />
        <p className="text-[15px] font-semibold text-brun sm:col-span-2">
          {t("Pour que les restaurants vous fassent une offre sans devoir vous rappeler", "So the restaurants can send you an offer without having to call you back")}
        </p>
        <Champ libelle={t("Format", "Format")} nom="format" erreur={e.format}>
          <select id="format" name="format" defaultValue={v.format ?? ""} className={classeSaisie} {...invalide("format")}>
            <option value="" disabled>
              {t("Choisir…", "Choose…")}
            </option>
            {FORMATS.map((o) => (
              <option key={o.value} value={o.value}>
                {libelle(o, langue)}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle={t("Boissons", "Drinks")} nom="boissons">
          <select id="boissons" name="boissons" defaultValue={v.boissons ?? ""} className={classeSaisie}>
            <option value="">{t("Choisir… (facultatif)", "Choose… (optional)")}</option>
            {BOISSONS.map((o) => (
              <option key={o.value} value={o.value}>
                {libelle(o, langue)}
              </option>
            ))}
          </select>
        </Champ>
        <div className="grid grid-cols-2 gap-3">
          <Champ libelle={t("Arrivée vers", "Arrival around")} nom="heure_debut">
            <input id="heure_debut" name="heure_debut" type="time" step={900} defaultValue={v.heure_debut} className={classeSaisie} />
          </Champ>
          <Champ libelle={t("Fin vers", "Ends around")} nom="heure_fin">
            <input id="heure_fin" name="heure_fin" type="time" step={900} defaultValue={v.heure_fin} className={classeSaisie} />
          </Champ>
        </div>
        <Champ libelle={t("Privatisation", "Privacy")} nom="privatisation">
          <select id="privatisation" name="privatisation" defaultValue={v.privatisation ?? ""} className={classeSaisie}>
            <option value="">{t("Choisir… (facultatif)", "Choose… (optional)")}</option>
            {PRIVATISATIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {libelle(o, langue)}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle={t("Dont enfants (facultatif)", "Of which children (optional)")} nom="enfants">
          <input id="enfants" name="enfants" type="number" min={0} max={2000} inputMode="numeric" placeholder="0" defaultValue={v.enfants} className={classeSaisie} />
        </Champ>
        <ChoixMultiples
          legende={t("Régimes alimentaires (facultatif)", "Dietary needs (optional)")}
          nom="regimes"
          options={REGIMES}
          langue={langue}
          choisis={regimesChoisis}
        />
        <ChoixMultiples
          legende={t("Sur place, il nous faut… (facultatif)", "On the night we need… (optional)")}
          nom="besoins"
          options={BESOINS}
          langue={langue}
          choisis={besoinsChoisis}
        />
        <Champ
          libelle={t("Votre événement en quelques mots", "Your event in a few words")}
          nom="envies"
          erreur={e.envies}
          aide={t(
            "Racontez-nous la fête : l'ambiance rêvée, le menu, la playlist, le dress code, les surprises…",
            "Tell us about the party: the dream vibe, the menu, the playlist, the dress code, the surprises…",
          )}
          className="sm:col-span-2"
        >
          <textarea id="envies" name="envies" rows={4} maxLength={2000} required aria-required="true" defaultValue={v.envies} placeholder={t("Ex. : les 40 ans de Julie, apéro qui s'éternise, DJ à partir de 22 h et gâteau surprise au dessert.", "E.g. Julie's 40th, drinks that go on forever, a DJ from 10 pm and a surprise cake for dessert.")} className={classeSaisie} {...invalide("envies")} />
        </Champ>
      </fieldset>

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="mb-5 text-[20px] font-bold text-brun">{t("Vos coordonnées", "Your details")}</legend>
        <Champ libelle={t("Prénom", "First name")} nom="prenom" erreur={e.prenom}>
          <input id="prenom" name="prenom" autoComplete="given-name" defaultValue={v.prenom} className={classeSaisie} {...invalide("prenom")} />
        </Champ>
        <Champ libelle={t("Nom", "Last name")} nom="nom" erreur={e.nom}>
          <input id="nom" name="nom" autoComplete="family-name" defaultValue={v.nom} className={classeSaisie} {...invalide("nom")} />
        </Champ>
        <Champ libelle={t("E-mail", "Email")} nom="email" erreur={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={classeSaisie} {...invalide("email")} />
        </Champ>
        <Champ libelle={t("Téléphone", "Phone")} nom="telephone" erreur={e.telephone}>
          <input id="telephone" name="telephone" type="tel" autoComplete="tel" placeholder="+41 79 000 00 00" defaultValue={v.telephone} className={classeSaisie} {...invalide("telephone")} />
        </Champ>
        <Champ libelle={t("Entreprise (si c'est un événement pro)", "Company (for a work event)")} nom="entreprise" className="sm:col-span-2">
          <input id="entreprise" name="entreprise" autoComplete="organization" defaultValue={v.entreprise} className={classeSaisie} />
        </Champ>
      </fieldset>

      {lieux ? (
        <LieuxQuiCorrespondent
          lieux={proposes}
          criteres={criteres}
          langue={langue}
          estCoche={estCoche}
          nbCoches={nbCoches}
          plein={nbCoches >= MAX_LIEUX}
          basculer={(slug, coche) => setChoixManuels((c) => ({ ...c, [slug]: coche }))}
        />
      ) : null}

      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-[14px] text-texte-doux">
          <input type="checkbox" name="consentement" defaultChecked={v.consentement === "on"} className="mt-0.5 size-4 shrink-0 accent-[#c9a876]" />
          {t(
            `J'accepte que ${MARQUE} transmette ma demande et mes coordonnées aux lieux sélectionnés pour qu'ils me fassent une offre.`,
            `I agree that ${MARQUE} may pass my request and contact details on to the selected venues so they can send me an offer.`,
          )}
        </label>
        {e.consentement ? <p className="text-[13px] text-red-400">{e.consentement}</p> : null}
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
        <BoutonEnvoi enCours={enCours} texteEnCours={t("Envoi en cours…", "Sending…")}>
          {nbCoches === 1
            ? t("Contacter ce restaurant", "Contact this restaurant")
            : nbCoches > 1
              ? t(`Contacter ces ${nbCoches} restaurants`, `Contact these ${nbCoches} restaurants`)
              : t("Envoyer ma demande", "Send my request")}
        </BoutonEnvoi>
        <p className="text-[13px] text-texte-doux">
          {t("Gratuit, sans engagement et sans mal de crâne.", "Free, no strings attached and no hangover.")}
        </p>
      </div>
    </form>
  );
}

const CLE_BROUILLON = "tchin-brouillon-demande";
/**
 * Nombre de restaurants cochés d'office dans la liste, et maximum par demande (18 déc. 2026, Alexandre :
 * 5 restaurants au plus). Au-delà, les autres cases sont désactivées tant que le client n'en décoche pas une.
 */
const COCHES_PAR_DEFAUT = 5;
const MAX_LIEUX = 5;

/** Lieux venus d'une fiche en tête (même s'ils ne cochent pas tous les critères), puis ceux qui correspondent. */
function listeProposee(lieux: LieuCritere[], criteres: Criteres, preferes: string[]): LieuCritere[] {
  const enTete = preferes.map((s) => lieux.find((l) => l.slug === s)).filter((l): l is LieuCritere => !!l);
  return [...enTete, ...lieuxCorrespondants(lieux, criteres).filter((l) => !preferes.includes(l.slug))];
}
const CHAMPS_BROUILLON = ["occasion", "date", "invites", "budget", "format", "boissons", "heure_debut", "heure_fin", "privatisation", "enfants", "envies", "prenom", "nom", "email", "telephone", "entreprise"];

function sauverBrouillon(form: HTMLFormElement) {
  try {
    const fd = new FormData(form);
    const brouillon = Object.fromEntries(
      CHAMPS_BROUILLON.map((k) => [k, String(fd.get(k) ?? "")]).filter(([, val]) => val),
    );
    sessionStorage.setItem(CLE_BROUILLON, JSON.stringify(brouillon));
  } catch {}
}

function lireCriteres(form: HTMLFormElement): Criteres {
  const fd = new FormData(form);
  return {
    occasion: String(fd.get("occasion") ?? "") || undefined,
    invites: Number.parseInt(String(fd.get("invites") ?? ""), 10) || undefined,
    cuisines: fd.getAll("cuisines").map(String),
    types: fd.getAll("types_etablissement").map(String),
  };
}

function criteresDe(initial: ValeursDemande, valeurs?: Record<string, string>): Criteres {
  const v = { ...initial, ...valeurs } as Record<string, string | undefined>;
  return {
    occasion: v.occasion || undefined,
    invites: Number.parseInt(v.invites ?? "", 10) || undefined,
    cuisines: (v.cuisines ?? "").split(",").filter(Boolean),
    types: (v.types_etablissement ?? "").split(",").filter(Boolean),
  };
}

/**
 * Restaurants qui correspondent aux critères, affichés sous le formulaire et mis à jour à chaque choix
 * (13 déc. 2026). 14 déc. 2026 : chaque restaurant a une case (les 5 premiers cochés d'office) et la demande
 * part, en un clic, à tous ceux qui sont cochés ; plus de demande à un seul restaurant via sa fiche.
 * Chaque restaurant affiché compte comme « proposé » dans son espace, une fois par visite et par jeu de critères.
 */
function LieuxQuiCorrespondent({
  lieux,
  criteres,
  langue,
  estCoche,
  nbCoches,
  plein,
  basculer,
}: {
  lieux: LieuCritere[];
  criteres: Criteres;
  langue: Langue;
  estCoche: (slug: string, rang: number) => boolean;
  nbCoches: number;
  /** Déjà 5 restaurants cochés : les autres cases sont désactivées. */
  plein: boolean;
  basculer: (slug: string, coche: boolean) => void;
}) {
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const cle = useMemo(() => {
    const parts = [criteres.occasion ?? "", criteres.invites ?? "", (criteres.cuisines ?? []).join("+"), (criteres.types ?? []).join("+")];
    return parts.some((x) => x !== "") ? `form|${parts.join("|")}` : "";
  }, [criteres]);

  return (
    <section aria-live="polite" className="flex flex-col gap-4">
      <CompteurApparitions lieux={lieux.map((l) => l.slug)} criteres={cle} />
      <div className="flex flex-col gap-1">
        <h3 className="text-[20px] font-bold text-brun">
          {lieux.length === 0
            ? t("Aucun restaurant ne correspond… pour l'instant", "No restaurant matches… yet")
            : lieux.length === 1
              ? t("Ce restaurant correspond à votre demande", "This restaurant matches your request")
              : t(`Ces ${lieux.length} restaurants correspondent à votre demande`, `These ${lieux.length} restaurants match your request`)}
        </h3>
        <p className="text-[14px] text-texte-doux">
          {lieux.length === 0
            ? t(
                "Envoyez quand même votre demande : nous cherchons pour vous, y compris hors de notre sélection.",
                "Send your request anyway: we'll look for you, even beyond our selection.",
              )
            : t(
                "Une seule demande, plusieurs offres : elle part aux restaurants cochés, 5 au maximum. Décochez ceux qui ne vous tentent pas pour en choisir d'autres.",
                "One request, several offers: it goes to the restaurants ticked, 5 at most. Untick the ones you don't fancy to pick others.",
              )}
        </p>
      </div>
      {lieux.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {lieux.map((l, i) => {
            const coche = estCoche(l.slug, i);
            const bloque = plein && !coche;
            return (
              <li key={l.slug} className="flex flex-col gap-1">
                <label className={`group flex flex-col gap-2 ${bloque ? "cursor-not-allowed" : "cursor-pointer"}`}>
                  <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-taupe transition-opacity ${coche ? "" : "opacity-45"}`}>
                    {l.couverture ? (
                      <Image
                        src={l.couverture.src}
                        alt={l.couverture.alt}
                        fill
                        sizes="(min-width: 640px) 240px, 45vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className={`absolute right-2 top-2 flex size-8 items-center justify-center rounded-full text-[17px] font-bold shadow-[0_2px_10px_rgba(0,0,0,0.6)] transition-colors ${coche ? "bg-brun text-creme" : "bg-black/55 text-transparent ring-2 ring-white/70"}`}
                    >
                      ✓
                    </span>
                  </div>
                  <span className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      name="lieu"
                      value={l.slug}
                      checked={coche}
                      disabled={bloque}
                      onChange={(ev) => basculer(l.slug, ev.target.checked)}
                      className="sr-only"
                    />
                    <span className="flex flex-col">
                      <span className="text-[15px] font-semibold text-brun group-has-[:focus-visible]:underline">{l.nom}</span>
                      <span className="text-[13px] text-texte-doux">
                        {l.type}
                        {l.quartier ? ` · ${l.quartier}` : ""}
                      </span>
                    </span>
                  </span>
                </label>
                <Link
                  href={lien(langue, `/lieux/${l.slug}`)}
                  target="_blank"
                  className="self-start text-[13px] text-texte-doux underline underline-offset-4 hover:text-brun"
                >
                  {t("Voir la fiche", "See the page")}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
      {lieux.length > 0 && nbCoches === 0 ? (
        <p className="text-[13px] text-texte-doux">
          {t(
            "Aucun restaurant coché : nous lirons votre demande et chercherons pour vous.",
            "No restaurant ticked: we'll read your request and look for you.",
          )}
        </p>
      ) : null}
    </section>
  );
}

/**
 * Choix multiples : pastilles sur ordinateur ; sur mobile, menu déroulant replié
 * qui affiche les choix faits (un seul jeu de cases, pour un envoi identique).
 */
function ChoixMultiples({
  legende,
  nom,
  options,
  choisis,
  langue,
}: {
  legende: string;
  nom: string;
  options: { value: string; label: string; en: string }[];
  choisis: string[];
  langue: Langue;
}) {
  const [ouvert, setOuvert] = useState(false);
  const [selection, setSelection] = useState<string[]>(choisis);
  const racine = useRef<HTMLFieldSetElement>(null);
  const idListe = useId();

  useEffect(() => {
    if (!ouvert) return;
    const fermer = (e: Event) => {
      if (racine.current && !racine.current.contains(e.target as Node)) setOuvert(false);
    };
    const echap = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuvert(false);
    };
    document.addEventListener("pointerdown", fermer);
    document.addEventListener("keydown", echap);
    return () => {
      document.removeEventListener("pointerdown", fermer);
      document.removeEventListener("keydown", echap);
    };
  }, [ouvert]);

  const noms = options.filter((o) => selection.includes(o.value)).map((o) => libelle(o, langue));
  const resume =
    noms.length === 0
      ? tr(langue, "Choisir…", "Choose…")
      : noms.length <= 2
        ? noms.join(", ")
        : tr(langue, `${noms.length} choix : ${noms.slice(0, 2).join(", ")}…`, `${noms.length} picked: ${noms.slice(0, 2).join(", ")}…`);

  return (
    <fieldset ref={racine} className="relative flex min-w-0 flex-col gap-2 sm:col-span-2">
      <legend className="mb-2 text-[13px] font-semibold text-etiquette">{legende}</legend>
      <button
        type="button"
        aria-expanded={ouvert}
        aria-controls={idListe}
        onClick={() => setOuvert((o) => !o)}
        className={`${classeSaisie} flex items-center justify-between gap-3 text-left sm:hidden`}
      >
        <span className={`min-w-0 truncate ${noms.length === 0 ? "text-texte-doux" : ""}`}>{resume}</span>
        <span aria-hidden="true" className={`shrink-0 transition-transform ${ouvert ? "rotate-180" : ""}`}>▾</span>
      </button>
      <div
        id={idListe}
        onChange={(e) => {
          const c = e.target as HTMLInputElement;
          setSelection((s) => (c.checked ? [...s, c.value] : s.filter((x) => x !== c.value)));
        }}
        className={`${ouvert ? "flex" : "hidden"} flex-wrap gap-2 rounded-2xl border border-brun/15 bg-creme p-3 sm:flex sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0`}
      >
        {options.map((o) => (
          <label
            key={o.value}
            className="cursor-pointer rounded-full border border-brun/20 px-4 py-2 text-[14px] text-brun transition-colors has-[:checked]:border-brun has-[:checked]:bg-brun has-[:checked]:text-creme has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-or"
          >
            <input type="checkbox" name={nom} value={o.value} defaultChecked={choisis.includes(o.value)} className="sr-only" />
            {libelle(o, langue)}
          </label>
        ))}
        <button
          type="button"
          onClick={() => setOuvert(false)}
          className="ml-auto mt-1 rounded-full px-4 py-2 text-[14px] font-semibold text-brun underline underline-offset-4 sm:hidden"
        >
          {tr(langue, "Valider", "Done")}
        </button>
      </div>
    </fieldset>
  );
}
