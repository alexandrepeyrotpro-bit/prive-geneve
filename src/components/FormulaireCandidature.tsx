"use client";

import { useActionState } from "react";
import { envoyerCandidature, type EtatFormulaire } from "@/app/actions";
import { BoutonEnvoi, Champ, ChampPiege, classeSaisie, useFocusErreur, useFocusSucces } from "./champs";
import { ChampSuivi } from "./Suivi";
import { tr, type Langue } from "@/lib/i18n";

const ETAT_INITIAL: EtatFormulaire = { statut: "initial" };

export function FormulaireCandidature({ langue = "fr" }: { langue?: Langue }) {
  const [etat, action, enCours] = useActionState(envoyerCandidature, ETAT_INITIAL);
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const refForm = useFocusErreur(etat.cle);
  const refSucces = useFocusSucces(etat.statut === "succes");

  if (etat.statut === "succes") {
    return (
      <div ref={refSucces} tabIndex={-1} role="status" className="flex flex-col gap-3 rounded-[24px] bg-creme p-8 text-brun outline-none">
        <span className="text-[40px] font-bold text-or">✓</span>
        <h3 className="text-[24px] font-bold">{t("Merci ! Gardez votre téléphone à portée de main.", "Thank you! Keep your phone close.")}</h3>
        <p className="text-[16px] text-texte-doux">
          {t(
            "Nous vous rappelons pour présenter la sélection et organiser le shooting. Pensez à faire briller les verres.",
            "We'll call you back to present the selection and plan the photo shoot. Time to polish the glasses.",
          )}
        </p>
      </div>
    );
  }

  const v = etat.valeurs ?? {};
  const e = etat.erreurs ?? {};
  const invalide = (nom: string) =>
    e[nom] ? { "aria-invalid": true, "aria-describedby": `${nom}-erreur` } : {};

  return (
    <form key={etat.cle ?? "initial"} ref={refForm} action={action} noValidate className="relative grid grid-cols-1 gap-5 rounded-[24px] bg-creme p-6 sm:grid-cols-2 sm:p-8">
      <ChampPiege />
      <input type="hidden" name="langue" value={langue} />
      <ChampSuivi />
      {etat.message ? (
        <p role="alert" tabIndex={-1} className="rounded-xl bg-red-950/60 px-4 py-3 text-[14px] text-red-200 outline-none sm:col-span-2">
          {etat.message}
        </p>
      ) : null}
      <Champ libelle={t("Établissement", "Venue name")} nom="etablissement" erreur={e.etablissement}>
        <input id="etablissement" name="etablissement" autoComplete="organization" defaultValue={v.etablissement} className={classeSaisie} {...invalide("etablissement")} />
      </Champ>
      <Champ libelle={t("Votre nom", "Your name")} nom="contact" erreur={e.contact}>
        <input id="contact" name="contact" autoComplete="name" defaultValue={v.contact} className={classeSaisie} {...invalide("contact")} />
      </Champ>
      <Champ libelle={t("E-mail", "Email")} nom="email" erreur={e.email}>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={classeSaisie} {...invalide("email")} />
      </Champ>
      <Champ libelle={t("Téléphone", "Phone")} nom="telephone" erreur={e.telephone}>
        <input id="telephone" name="telephone" type="tel" autoComplete="tel" defaultValue={v.telephone} className={classeSaisie} {...invalide("telephone")} />
      </Champ>
      <Champ libelle={t("Quartier (facultatif)", "Neighbourhood (optional)")} nom="quartier">
        <input id="quartier" name="quartier" placeholder="Eaux-Vives, Plainpalais…" defaultValue={v.quartier} className={classeSaisie} />
      </Champ>
      <Champ libelle={t("Capacité maximale (facultatif)", "Maximum capacity (optional)")} nom="capacite">
        <input id="capacite" name="capacite" type="number" min={1} inputMode="numeric" defaultValue={v.capacite} className={classeSaisie} />
      </Champ>
      <Champ libelle={t("Message (facultatif)", "Message (optional)")} nom="message" className="sm:col-span-2">
        <textarea id="message" name="message" rows={3} defaultValue={v.message} className={classeSaisie} />
      </Champ>
      <div className="sm:col-span-2">
        <BoutonEnvoi enCours={enCours} texteEnCours={t("Envoi en cours…", "Sending…")}>
          {t("Je souhaite rejoindre la sélection", "I want to join the selection")}
        </BoutonEnvoi>
      </div>
    </form>
  );
}
