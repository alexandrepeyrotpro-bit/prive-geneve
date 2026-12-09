"use client";

import { useActionState, useState } from "react";
import { dateMinimaleEvenement } from "@/lib/dates";
import Link from "next/link";
import { envoyerDemande, type EtatFormulaire } from "@/app/actions";
import { ANIMATIONS, BUDGETS, CUISINES_DEMANDE, OCCASIONS, OCCASION_AUTRE, TYPES_ETABLISSEMENT } from "@/lib/occasions";
import { BoutonEnvoi, Champ, ChampPiege, classeSaisie } from "./champs";
import { MARQUE } from "@/lib/marque";

export type ValeursDemande = Partial<
  Record<"occasion" | "date" | "invites" | "budget" | "lieu" | "source", string>
>;

const ETAT_INITIAL: EtatFormulaire = { statut: "initial" };

export function FormulaireDemande({
  initial,
  lieux,
}: {
  initial: ValeursDemande;
  /** Noms des lieux, pour afficher le lieu fixé quand on vient d'une fiche. */
  lieux?: { slug: string; nom: string }[];
}) {
  const [etat, action, enCours] = useActionState(envoyerDemande, ETAT_INITIAL);
  const [dateInconnue, setDateInconnue] = useState(false);

  if (etat.statut === "succes") {
    return (
      <div className="flex flex-col items-start gap-4 rounded-[24px] bg-white p-8 shadow-sm">
        <span className="text-[48px] font-bold text-or">✓</span>
        <h2 className="text-[26px] font-bold text-brun">C&apos;est parti !</h2>
        <p className="max-w-[560px] text-[16px] text-texte-doux">
          Les lieux sont en train de dresser la table (dans leur tête, pour l&apos;instant). Nous
          transmettons votre demande à ceux qui correspondent à votre événement, et vous recevez leurs
          offres par e-mail ou par téléphone.
        </p>
        <Link href="/lieux" className="text-[15px] font-semibold text-brun underline underline-offset-4">
          Découvrir les lieux en attendant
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
      action={action}
      noValidate
      className="relative flex flex-col gap-8 rounded-[24px] bg-white p-6 shadow-sm sm:p-8"
    >
      <ChampPiege />
      <input type="hidden" name="source" value={v.source ?? "page-demande"} />

      {etat.message ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-900">
          {etat.message}
        </p>
      ) : null}

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="mb-5 text-[20px] font-bold text-brun">Votre événement</legend>
        <Champ libelle="Occasion" nom="occasion" erreur={e.occasion}>
          <select id="occasion" name="occasion" defaultValue={v.occasion ?? ""} className={classeSaisie} {...invalide("occasion")}>
            <option value="" disabled>
              Choisir…
            </option>
            {OCCASIONS.map((o) => (
              <option key={o.slug} value={o.slug}>
                {o.label}
              </option>
            ))}
            <option value={OCCASION_AUTRE.slug}>{OCCASION_AUTRE.label}</option>
          </select>
        </Champ>
        <Champ libelle="Date" nom="date" erreur={e.date}>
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
              Je ne sais pas encore
            </label>
            <label className="flex items-center gap-2 text-[14px] text-texte-doux">
              <input type="checkbox" name="date_flexible" defaultChecked={v.date_flexible === "on"} className="size-4 accent-[#c9a876]" />
              Mes dates sont flexibles
            </label>
          </div>
        </Champ>
        <Champ libelle="Nombre d'invités" nom="invites" erreur={e.invites}>
          <input id="invites" name="invites" type="number" min={2} max={2000} inputMode="numeric" placeholder="40" defaultValue={v.invites} className={classeSaisie} {...invalide("invites")} />
        </Champ>
        <Champ libelle="Budget par personne" nom="budget" erreur={e.budget}>
          <select id="budget" name="budget" defaultValue={v.budget ?? ""} className={classeSaisie} {...invalide("budget")}>
            <option value="" disabled>
              Choisir…
            </option>
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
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
            <span className="text-[14px] font-semibold text-brun">Lieu</span>
            <p className="rounded-xl bg-creme px-4 py-3 text-[16px] font-semibold text-brun">{nomsLieux.join(", ")}</p>
          </div>
        ) : null}
        {lieuFixe ? null : (
        <ChoixMultiples
            legende="Type de cuisine (facultatif, plusieurs choix possibles)"
            nom="cuisines"
            options={CUISINES_DEMANDE}
            choisis={cuisinesChoisies}
          />
        )}
        <ChoixMultiples
          legende="Animations et services (facultatif, plusieurs choix possibles)"
          nom="animations"
          options={ANIMATIONS}
          choisis={animationsChoisies}
        />
        {lieuFixe ? null : (
        <ChoixMultiples
            legende="Type d'établissement (facultatif, plusieurs choix possibles)"
            nom="types_etablissement"
            options={TYPES_ETABLISSEMENT}
            choisis={typesChoisis}
          />
        )}
        <Champ
          libelle="Votre événement en quelques mots (facultatif)"
          nom="envies"
          aide="Racontez-nous la fête : l'ambiance rêvée, le menu, la playlist, le dress code, les surprises…"
          className="sm:col-span-2"
        >
          <textarea id="envies" name="envies" rows={4} maxLength={2000} defaultValue={v.envies} placeholder="Ex. : les 40 ans de Julie, apéro qui s'éternise, DJ à partir de 22 h et gâteau surprise au dessert." className={classeSaisie} />
        </Champ>
      </fieldset>

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="mb-5 text-[20px] font-bold text-brun">Vos coordonnées</legend>
        <Champ libelle="Prénom" nom="prenom" erreur={e.prenom}>
          <input id="prenom" name="prenom" autoComplete="given-name" defaultValue={v.prenom} className={classeSaisie} {...invalide("prenom")} />
        </Champ>
        <Champ libelle="Nom" nom="nom" erreur={e.nom}>
          <input id="nom" name="nom" autoComplete="family-name" defaultValue={v.nom} className={classeSaisie} {...invalide("nom")} />
        </Champ>
        <Champ libelle="E-mail" nom="email" erreur={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={classeSaisie} {...invalide("email")} />
        </Champ>
        <Champ libelle="Téléphone" nom="telephone" erreur={e.telephone}>
          <input id="telephone" name="telephone" type="tel" autoComplete="tel" placeholder="+41 79 000 00 00" defaultValue={v.telephone} className={classeSaisie} {...invalide("telephone")} />
        </Champ>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-[14px] text-texte-doux">
          <input type="checkbox" name="consentement" defaultChecked={v.consentement === "on"} className="mt-0.5 size-4 shrink-0 accent-[#c9a876]" />
          J&apos;accepte que {MARQUE} transmette ma demande et mes coordonnées aux lieux
          sélectionnés pour qu&apos;ils me fassent une offre.
        </label>
        {e.consentement ? <p className="text-[13px] text-red-800">{e.consentement}</p> : null}
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
        <BoutonEnvoi enCours={enCours}>Envoyer, et que la fête commence !</BoutonEnvoi>
        <p className="text-[13px] text-texte-doux">Gratuit, sans engagement et sans mal de crâne.</p>
      </div>
    </form>
  );
}

function ChoixMultiples({
  legende,
  nom,
  options,
  choisis,
}: {
  legende: string;
  nom: string;
  options: { value: string; label: string }[];
  choisis: string[];
}) {
  return (
    <fieldset className="flex flex-col gap-2 sm:col-span-2">
      <legend className="mb-2 text-[14px] font-semibold text-brun">{legende}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="cursor-pointer rounded-full border border-brun/20 px-4 py-2 text-[14px] text-brun transition-colors has-[:checked]:border-brun has-[:checked]:bg-brun has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-or"
          >
            <input type="checkbox" name={nom} value={o.value} defaultChecked={choisis.includes(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
