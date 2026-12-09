import Link from "next/link";
import { Logo } from "./Logo";
import { ChoixLangue } from "./ChoixLangue";
import { getLangue } from "@/lib/langue";
import { lien, tr } from "@/lib/i18n";
import { EMAIL_CONTACT } from "@/lib/marque";

export async function Footer() {
  const langue = await getLangue();
  return (
    <footer className="bg-brun-nuit">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-10 sm:flex-row sm:items-start sm:justify-between sm:px-8 lg:px-[120px]">
        <Link href={lien(langue, "/")} className="text-[30px]">
          <Logo sombre />
        </Link>
        <div className="flex flex-col gap-2 text-[14px] text-etiquette sm:items-end">
          <span>{tr(langue, "Un projet Akesso", "An Akesso project")}</span>
          <Link href={lien(langue, "/agenda")} className="hover:text-creme-texte">
            {tr(langue, "Agenda", "What's on")}
          </Link>
          <Link href={lien(langue, "/blog")} className="hover:text-creme-texte">
            Blog
          </Link>
          <Link href={lien(langue, "/restaurants")} className="hover:text-creme-texte">
            {tr(langue, "Espace restaurants", "For restaurants")}
          </Link>
          <a href={`mailto:${EMAIL_CONTACT}`} className="hover:text-creme-texte">
            {EMAIL_CONTACT}
          </a>
          <ChoixLangue langue={langue} className="hover:text-creme-texte" />
        </div>
      </div>
    </footer>
  );
}
