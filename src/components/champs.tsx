import { useEffect, useRef, type ReactNode } from "react";

export const classeSaisie =
  "w-full rounded-xl border border-brun/15 bg-creme px-4 py-3 text-[16px] text-brun outline-none transition-colors placeholder:text-brun/40 focus:border-or focus:ring-2 focus:ring-or/30 aria-[invalid=true]:border-red-400";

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
        <p id={`${nom}-erreur`} className="flex items-start gap-1.5 text-[13px] text-red-400">
          <span aria-hidden>⚠</span>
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
      aria-busy={enCours}
      className="inline-flex items-center gap-3 rounded-[32px] bg-creme px-8 py-4 text-[16px] font-semibold text-brun transition-colors hover:bg-sable bouton-pop disabled:cursor-wait disabled:opacity-70"
    >
      {enCours ? (
        <>
          <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-brun/25 border-t-brun" />
          {texteEnCours}
        </>
      ) : (
        children
      )}
    </button>
  );
}

/**
 * Après une réponse du serveur : place le curseur sur le premier champ en erreur
 * (ou sur le message d'erreur général), pour ne pas laisser l'internaute chercher ce qui manque.
 */
export function useFocusErreur(cle: number | undefined) {
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!cle || !ref.current) return;
    const cible =
      ref.current.querySelector<HTMLElement>("[aria-invalid=true]") ??
      ref.current.querySelector<HTMLElement>("[role=alert]");
    if (!cible) return;
    cible.scrollIntoView({ block: "center", behavior: "smooth" });
    cible.focus({ preventScroll: true });
  }, [cle]);
  return ref;
}

/** Message de succès : il prend le focus et revient à l'écran (lecteurs d'écran compris). */
export function useFocusSucces(succes: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!succes || !ref.current) return;
    ref.current.scrollIntoView({ block: "center", behavior: "smooth" });
    ref.current.focus({ preventScroll: true });
  }, [succes]);
  return ref;
}
