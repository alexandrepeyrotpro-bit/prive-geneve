import type { ReactNode } from "react";

export const classeSaisie =
  "w-full rounded-xl border border-brun/15 bg-creme px-4 py-3 text-[16px] text-brun outline-none transition-colors placeholder:text-brun/40 focus:border-or focus:ring-2 focus:ring-or/30 aria-[invalid=true]:border-red-700";

export function Champ({
  libelle,
  nom,
  erreur,
  aide,
  children,
  className = "",
}: {
  libelle: string;
  nom: string;
  erreur?: string;
  aide?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={nom} className="text-[13px] font-semibold text-etiquette">
        {libelle}
      </label>
      {children}
      {aide && !erreur ? <p className="text-[13px] text-texte-doux">{aide}</p> : null}
      {erreur ? (
        <p id={`${nom}-erreur`} className="text-[13px] text-red-800">
          {erreur}
        </p>
      ) : null}
    </div>
  );
}

/** Champ piège invisible : les robots le remplissent, pas les humains. */
export function ChampPiege() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Site web
        <input type="text" name="site_web" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function BoutonEnvoi({
  enCours,
  children,
  texteEnCours = "Envoi en cours…",
}: {
  enCours: boolean;
  children: ReactNode;
  texteEnCours?: string;
}) {
  return (
    <button
      type="submit"
      disabled={enCours}
      className="rounded-[32px] bg-creme px-8 py-4 text-[16px] font-semibold text-brun transition-colors hover:bg-sable bouton-pop disabled:opacity-60"
    >
      {enCours ? texteEnCours : children}
    </button>
  );
}
