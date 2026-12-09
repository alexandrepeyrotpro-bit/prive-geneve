import { lang } from "next/root-params";
import { estLangue, type Langue } from "./i18n";

/** Langue de la page en cours (segment [lang] des URL, fr par défaut). Côté serveur uniquement. */
export async function getLangue(): Promise<Langue> {
  const l = await lang();
  return estLangue(l) ? l : "fr";
}
