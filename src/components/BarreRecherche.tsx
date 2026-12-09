import Form from "next/form";
import { BUDGETS, OCCASIONS } from "@/lib/occasions";
import { ChampDate } from "./ChampDate";

const champ =
  "flex flex-col gap-1 px-5 py-3 lg:px-6 rounded-[28px] focus-within:bg-sable/60 transition-colors";
const etiquette = "text-[12px] font-semibold text-etiquette";
const saisie =
  "w-full bg-transparent text-[16px] text-brun outline-none placeholder:text-brun/70 appearance-none";

/** Barre de recherche du hero : envoie vers le formulaire de demande, pré-rempli. */
export function BarreRecherche() {
  return (
    <Form
      action="/demande"
      className="grid w-full max-w-[940px] grid-cols-1 gap-1 rounded-[28px] border-2 border-brun bg-white p-2 shadow-[6px_6px_0_var(--color-brun-nuit)] sm:grid-cols-2 lg:flex lg:items-center lg:rounded-[40px]"
    >
      <input type="hidden" name="source" value="accueil-recherche" />
      <label className={`${champ} lg:w-[172px]`}>
        <span className={etiquette}>Occasion</span>
        <select name="occasion" defaultValue="" className={saisie}>
          <option value="">Choisir l&apos;occasion…</option>
          {OCCASIONS.map((o) => (
            <option key={o.slug} value={o.slug}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <label className={`${champ} lg:w-[176px]`}>
        <span className={etiquette}>Date</span>
        <ChampDate className={saisie} />
      </label>
      <label className={`${champ} lg:w-[166px]`}>
        <span className={etiquette}>Invités</span>
        <input
          type="number"
          name="invites"
          min={2}
          max={2000}
          inputMode="numeric"
          placeholder="40"
          className={saisie}
        />
      </label>
      <label className={`${champ} lg:w-[214px]`}>
        <span className={etiquette}>Budget</span>
        <select name="budget" defaultValue="" className={saisie}>
          <option value="">80–120 CHF / pers.</option>
          {BUDGETS.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="rounded-[32px] bg-white px-8 py-[18px] text-[16px] font-semibold whitespace-nowrap text-brun hover:bg-sable bouton-pop sm:col-span-2 lg:ml-auto"
      >
        Trouver mon lieu
      </button>
    </Form>
  );
}
