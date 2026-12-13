"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { dateMinimaleEvenement } from "@/lib/dates";
import Link from "next/link";
import { envoyerDemande, type EtatFormulaire } from "@/app/actions";
import { AFFICHER_ANIMATIONS, ANIMATIONS, BUDGETS, CUISINES_DEMANDE, OCCASIONS, OCCASION_AUTRE, TYPES_ETABLISSEMENT, libelle } from "@/lib/occasions";
import { lien, tr, type Langue } from "@/lib/i18n";
import { BoutonEnvoi, Champ, ChampPiege, classeSaisie, useFocusErreur, useFocusSucces } from "./champs";
import { ChampSuivi } from "./Suivi";
import { MARQUE } from "@/lib/marque";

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
  /** Noms des lieux, pour afficher le lieu fixé quand on vient d'une fiche. */
  lieux?: { slug: string; nom: string }[];
}) {
  const [etat, action, enCours] = useActionState(envoyerDemande, ETAT_INITIAL);
  const [dateInconnue, setDateInconnue] = useState(false);
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const refForm = useFocusErreur(etat.cle);
  const refSucces = useFocusSucces(etat.statut === "succes");

  if (etat.statut === "succes") {
    return (
      <div ref={refSucces} tabIndex={-1} role="status" className="flex scroll-mt-28 flex-col items-start gap-4 rounded-[24px] bg-creme p-8 shadow-sm outline-none">
        <span className="text-[48px] font-bold text-or">✓</span>
        <h2 className="text-[26px] font-bold text-brun">{t("C'est parti !", "Here we go!")}</h2>
        <p className="max-w-[560px] text-[16px] text-texte-doux">
          {t(
            "Les lieux sont en train de dresser la table (dans leur tête, pour l'instant). Nous transmettons votre demande à ceux qui correspondent à votre événement, et vous recevez leurs offres par e-mail ou par téléphone.",
            "The venues are already setting the table (in their heads, for now). We pass your request on to the ones that fit your event, and their offers reach you by email or phone.",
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
  const lieuxChoisis = (v.lieu ?? "").split(",").filter(Boolean);
  /** Demande venue de la fiche d'un lieu : le lieu est fixé, pas d'autre choix de lieu. */
  const lieuFixe = lieuxChoisis.length > 0;
  const nomsLieux = lieuxChoisis.map((slug) => lieux?.find((l) => l.slug === slug)?.nom ?? slug);
  const cuisinesChoisies = (v.cuisines ?? "").split(",").filter(Boolean);
  const typesChoisis = (v.types_etablissement ?? "").split(",").filter(Boolean);
  const animationsChoisies = (v.animations ?? "").split(",").filter(Boolean);
  const invalide = (nom: string) =>
    e[nom] ? { "aria-invalid": true, "aria-describedby": `${nom}-erreur` } : {};

  return (
    <form
      key={etat.cle ?? "initial"}
      ref={refForm}
      action={action}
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
        {/* Lieu venu d'une fiche (?lieu=…) : fixé, affiché, sans autre choix de lieu. */}
        {lieuxChoisis.map((slug) => (
          <input key={slug} type="hidden" name="lieu" value={slug} />
        ))}
        {lieuFixe ? (
          <div className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-[14px] font-semibold text-brun">{t("Lieu", "Venue")}</span>
            <p className="rounded-xl bg-creme px-4 py-3 text-[16px] font-semibold text-brun">{nomsLieux.join(", ")}</p>
          </div>
        ) : null}
        {lieuFixe ? null : (
        <ChoixMultiples
            legende={t("Type de cuisine (facultatif, plusieurs choix possibles)", "Type of cuisine (optional, pick as many as you like)")}
            nom="cuisines"
            options={CUISINES_DEMANDE}
            langue={langue}
            choisis={cuisinesChoisies}
          />
        )}
{AFFICHER_ANIMATIONS ? (
        <ChoixMultiples
          legende={t("Animations et services (facultatif, plusieurs choix possibles)", "Entertainment and extras (optional, pick as many as you like)")}
          nom="animations"
          options={ANIMATIONS}
          langue={langue}
          choisis={animationsChoisies}
        />
        ) : null}
        {lieuFixe ? null : (
        <ChoixMultiples
            legende={t("Type d'établissement (facultatif, plusieurs choix possibles)", "Type of venue (optional, pick as many as you like)")}
            nom="types_etablissement"
            options={TYPES_ETABLISSEMENT}
            langue={langue}
            choisis={typesChoisis}
          />
        )}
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
      </fieldset>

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
          {t("Envoyer, et que la fête commence !", "Send it, and let the party begin!")}
        </BoutonEnvoi>
        <p className="text-[13px] text-texte-doux">
          {t("Gratuit, sans engagement et sans mal de crâne.", "Free, no strings attached and no hangover.")}
        </p>
      </div>
    </form>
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
