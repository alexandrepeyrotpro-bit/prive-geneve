import Link from "next/link";
import { Logo } from "./Logo";
import { ChoixLangue } from "./ChoixLangue";
import { BoutonCopier } from "./Finitions";
import { getLangue } from "@/lib/langue";
import { lien, tr } from "@/lib/i18n";
import { EMAIL_CONTACT, MARQUE } from "@/lib/marque";
import { PAGES_OCCASIONS, textePageOccasion } from "@/lib/pages-occasions";

/** Pied de page : marque et accroche, puis deux colonnes de liens (organiser, restaurants). */
export async function Footer() {
  const langue = await getLangue();
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const lienClasse = "hover:text-creme-texte";
  const titreClasse = "text-[12px] font-semibold tracking-[0.12em] text-creme-texte uppercase";
  return (
    <footer className="bg-brun-nuit">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 pt-12 pb-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-[120px]">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Link href={lien(langue, "/")} className="w-fit text-[30px]" aria-label={MARQUE}>
            <Logo sombre />
          </Link>
          <p className="max-w-[340px] text-[14px] text-etiquette">
            {t(
              "Restos, bars et salons privés à Genève, en entier ou juste un coin, pour toutes les fêtes qui méritent mieux que votre salon.",
              "Restaurants, bars and private rooms in Geneva, the whole place or just a corner, for every party that deserves better than your living room.",
            )}
          </p>
          <Link
            href={lien(langue, "/demande")}
            className="mt-1 w-fit rounded-[32px] border-2 border-brun bg-creme px-6 py-3 text-[14px] font-semibold text-brun hover:bg-sable"
          >
            {t("Demander un devis", "Get a quote")}
          </Link>
        </div>

        <nav aria-label={t("Organiser", "Plan")} className="flex flex-col gap-3 text-[14px] text-etiquette">
          <p className={titreClasse}>{t("Organiser", "Plan")}</p>
          <Link href={lien(langue, "/lieux")} className={lienClasse}>
            {t("Lieux partenaires", "Partner venues")}
          </Link>
          {PAGES_OCCASIONS.map((o) => (
            <Link key={o.slug} href={lien(langue, `/occasions/${o.slug}`)} className={lienClasse}>
              {textePageOccasion(o, langue).court}
            </Link>
          ))}
          <Link href={lien(langue, "/#comment-ca-marche")} className={lienClasse}>
            {t("Comment ça marche", "How it works")}
          </Link>
          <Link href={lien(langue, "/agenda")} className={lienClasse}>
            {t("Agenda", "What's on")}
          </Link>
          <Link href={lien(langue, "/blog")} className={lienClasse}>
            Blog
          </Link>
        </nav>

        <nav aria-label={t("Restaurants et contact", "Restaurants and contact")} className="flex flex-col gap-3 text-[14px] text-etiquette">
          <p className={titreClasse}>{t("Restaurants", "Restaurants")}</p>
          <Link href={lien(langue, "/restaurants")} className={lienClasse}>
            {t("Espace restaurants", "For restaurants")}
          </Link>
          <Link href={lien(langue, "/restaurants#rejoindre")} className={lienClasse}>
            {t("Devenir partenaire", "Become a partner")}
          </Link>
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href={`mailto:${EMAIL_CONTACT}`} className={lienClasse}>
              {EMAIL_CONTACT}
            </a>
            <BoutonCopier
              texte={EMAIL_CONTACT}
              libelle={t("Copier", "Copy")}
              libelleCopie={t("Copié !", "Copied!")}
              className="text-[12px] font-semibold hover:text-creme-texte"
            />
          </span>
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-5 text-[13px] text-etiquette sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-[120px]">
        <span>
          © 2026 {MARQUE} · {t("Un projet Akesso", "An Akesso project")}
        </span>
        <ChoixLangue langue={langue} className={lienClasse} />
      </div>
    </footer>
  );
}
