"use client";

import { useActionState } from "react";
import { demanderConnexion, type EtatConnexion } from "@/app/espace-actions";

export function ConnexionAdmin({ espace, expiree }: { espace: string; expiree: boolean }) {
  const [etat, action, enCours] = useActionState<EtatConnexion, FormData>(demanderConnexion, { statut: "initial" });
  return (
    <form action={action} className="flex flex-col items-start gap-4">
      <input type="hidden" name="espace" value={espace} />
      {expiree && etat.statut === "initial" ? (
        <p className="text-[15px] text-or">Ce lien de connexion a expiré ou a déjà servi. Demandez-en un nouveau.</p>
      ) : null}
      {etat.statut === "envoye" ? (
        <p className="text-[16px] text-brun" role="status">
          C&apos;est parti : ouvrez la boîte contact@tchintchin.ch et cliquez sur le lien (valable 15 minutes).
        </p>
      ) : (
        <button
          type="submit"
          disabled={enCours}
          className="rounded-[32px] bg-creme px-7 py-3.5 text-[16px] font-semibold text-brun ring-1 ring-brun/70 hover:bg-sable disabled:opacity-60 bouton-pop"
        >
          {enCours ? "Envoi…" : "Recevoir un lien de connexion"}
        </button>
      )}
      {etat.statut === "erreur" ? (
        <p className="text-[15px] text-or" role="alert">L&apos;e-mail n&apos;a pas pu partir. Réessayez dans un instant.</p>
      ) : null}
    </form>
  );
}
