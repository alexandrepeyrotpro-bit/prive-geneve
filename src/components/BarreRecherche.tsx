import Form from "next/form";
import { BUDGETS, OCCASIONS, libelle } from "@/lib/occasions";
import { getLangue } from "@/lib/langue";
import { lien, tr } from "@/lib/i18n";
import { ChampDate } from "./ChampDate";

const champ =
  "flex flex-col gap-1 px-5 py-3 lg:px-6 rounded-[28px] focus-within:bg-sable/60 transition-colors";
const etiquette = "text-[12px] font-semibold text-etiquette";
const saisie =
  "w-full bg-transparent text-[16px] text-brun outline-none placeholder:text-brun/70 appearance-none";

/** Barre de recherche du hero : envoie vers le formulaire de demande, pré-rempli. */
export async function BarreRecherche() {
  const langue = await getLangue();
  return (
    <Form
      action={lien(langue, "/demande")}
      className="grid w-full max-w-[940px] grid-cols-1 gap-1 rounded-[28px] border border-brun/15 bg-creme p-2 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.7)] sm:grid-cols-2 lg:flex lg:items-center lg:rounded-[40px]"
    >
      <input type="hidden" name="source" value="accueil-recherche" />
      <label className={`${champ} lg:w-[172px]`}>
        <span className={etiquette}>{tr(langue, "Occasion", "Occasion")}</span>
        <select name="occasion" defaultValue="" className={saisie}>
          <option value="">{tr(langue, "Choisir l'occasion…", "Pick the occasion…")}</option>
          {OCCASIONS.map((o) => (
            <option key={o.slug} value={o.slug}>
              {libelle(o, langue)}
            </option>
          ))}
        </select>
      </label>
      <label className={`${champ} lg:w-[176px]`}>
        <span className={etiquette}>Date</span>
        <ChampDate className={saisie} />
      </label>
      <label className={`${champ} lg:w-[166px]`}>
        <span className={etiquette}>{tr(langue, "Invités", "Guests")}</span>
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
          <option value="">{tr(langue, "80–120 CHF / pers.", "CHF 80–120 pp")}</option>
          {BUDGETS.map((b) => (
            <option key={b.value} value={b.value}>
              {libelle(b, langue)}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="rounded-[32px] bg-creme px-8 py-[18px] text-[16px] font-semibold whitespace-nowrap text-brun hover:bg-sable bouton-pop sm:col-span-2 lg:ml-auto"
      >
        {tr(langue, "Trouver mon lieu", "Find my venue")}
      </button>
    </Form>
  );
}
