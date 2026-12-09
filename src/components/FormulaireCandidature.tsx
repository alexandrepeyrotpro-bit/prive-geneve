"use client";

import { useActionState } from "react";
import { envoyerCandidature, type EtatFormulaire } from "@/app/actions";
import { BoutonEnvoi, Champ, ChampPiege, classeSaisie } from "./champs";

const ETAT_INITIAL: EtatFormulaire = { statut: "initial" };

export function FormulaireCandidature() {
  const [etat, action, enCours] = useActionState(envoyerCandidature, ETAT_INITIAL);

  if (etat.statut === "succes") {
    return (
      <div className="flex flex-col gap-3 rounded-[24px] bg-white p-8 text-brun">
        <span className="text-[40px] font-bold text-or">✓</span>
        <h3 className="text-[24px] font-bold">Merci ! Gardez votre téléphone à portée de main.</h3>
        <p className="text-[16px] text-texte-doux">
          Nous vous rappelons pour présenter la sélection et organiser le shooting. Pensez à faire briller les verres.
        </p>
      </div>
    );
  }

  const v = etat.valeurs ?? {};
  const e = etat.erreurs ?? {};
  const invalide = (nom: string) =>
    e[nom] ? { "aria-invalid": true, "aria-describedby": `${nom}-erreur` } : {};

  return (
    <form key={etat.cle ?? "initial"} action={action} noValidate className="relative grid grid-cols-1 gap-5 rounded-[24px] bg-white p-6 sm:grid-cols-2 sm:p-8">
      <ChampPiege />
      {etat.message ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-900 sm:col-span-2">
          {etat.message}
        </p>
      ) : null}
      <Champ libelle="Établissement" nom="etablissement" erreur={e.etablissement}>
        <input id="etablissement" name="etablissement" autoComplete="organization" defaultValue={v.etablissement} className={classeSaisie} {...invalide("etablissement")} />
      </Champ>
      <Champ libelle="Votre nom" nom="contact" erreur={e.contact}>
        <input id="contact" name="contact" autoComplete="name" defaultValue={v.contact} className={classeSaisie} {...invalide("contact")} />
      </Champ>
      <Champ libelle="E-mail" nom="email" erreur={e.email}>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={classeSaisie} {...invalide("email")} />
      </Champ>
      <Champ libelle="Téléphone" nom="telephone" erreur={e.telephone}>
        <input id="telephone" name="telephone" type="tel" autoComplete="tel" defaultValue={v.telephone} className={classeSaisie} {...invalide("telephone")} />
      </Champ>
      <Champ libelle="Quartier (facultatif)" nom="quartier">
        <input id="quartier" name="quartier" placeholder="Eaux-Vives, Plainpalais…" defaultValue={v.quartier} className={classeSaisie} />
      </Champ>
      <Champ libelle="Capacité maximale (facultatif)" nom="capacite">
        <input id="capacite" name="capacite" type="number" min={1} inputMode="numeric" defaultValue={v.capacite} className={classeSaisie} />
      </Champ>
      <Champ libelle="Message (facultatif)" nom="message" className="sm:col-span-2">
        <textarea id="message" name="message" rows={3} defaultValue={v.message} className={classeSaisie} />
      </Champ>
      <div className="sm:col-span-2">
        <BoutonEnvoi enCours={enCours}>Je souhaite rejoindre la sélection</BoutonEnvoi>
      </div>
    </form>
  );
}
