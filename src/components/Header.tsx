import Link from "next/link";
import { LienLogo } from "./LienLogo";
import { Logo } from "./Logo";
import { PastilleBlog } from "./Nouveau";
import { ChoixLangue } from "./ChoixLangue";
import { MenuMobile } from "./MenuMobile";
import { getLangue } from "@/lib/langue";
import { lien, tr } from "@/lib/i18n";

export async function Header() {
  const langue = await getLangue();
  const LIENS: { href: string; label: string; large?: boolean; pastille?: boolean }[] = [
    { href: lien(langue, "/lieux"), label: tr(langue, "Lieux", "Venues") },
    { href: lien(langue, "/agenda"), label: tr(langue, "Agenda", "What's on") },
    { href: lien(langue, "/blog"), label: "Blog", pastille: true },
    // Masqué entre 1024 et 1280 px pour que le menu tienne sur une ligne.
    { href: lien(langue, "/#comment-ca-marche"), label: tr(langue, "Comment ça marche", "How it works"), large: true },
    { href: lien(langue, "/restaurants"), label: tr(langue, "Espace restaurants", "For restaurants") },
  ];
  const devis = tr(langue, "Demander un devis", "Get a quote");
  return (
    <header className="sticky top-0 z-30 border-b-2 border-brun bg-creme/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-8 lg:px-[120px] lg:py-6">
        <div className="flex items-end gap-2 sm:gap-3">
          <LienLogo href={lien(langue, "/")} className="py-1 text-[28px] lg:text-[34px]">
            <Logo anime />
          </LienLogo>
          <a
            href="https://akessoagency.com/"
            target="_blank"
            rel="noopener"
            className="mb-[6px] whitespace-nowrap text-[11px] leading-none text-texte-doux hover:text-brun lg:mb-[9px] lg:text-[12px]"
          >
            by <span className="font-semibold">Akesso Agency</span>
          </a>
        </div>

        <nav
          aria-label={tr(langue, "Navigation principale", "Main navigation")}
          className="hidden items-center gap-5 lg:flex xl:gap-9"
        >
          {LIENS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap text-[15px] text-brun hover:text-texte-doux ${l.large ? "hidden xl:inline" : ""}`}
            >
              {l.label}
              {l.pastille && <PastilleBlog />}
            </Link>
          ))}
          <ChoixLangue langue={langue} className="whitespace-nowrap text-[13px] text-brun hover:text-texte-doux" />
          <Link
            href={lien(langue, "/demande")}
            className="whitespace-nowrap rounded-[24px] bg-white px-5 py-3 text-[14px] font-semibold text-brun bouton-pop"
          >
            {devis}
          </Link>
        </nav>

        {/* Menu mobile sans JavaScript */}
        <MenuMobile className="group relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border-2 border-brun bg-white px-4 py-2 text-sm font-semibold text-brun [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 mt-2 flex w-64 flex-col gap-1 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-brun/10">
            {LIENS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-[15px] text-brun hover:bg-sable"
              >
                {l.label}
                {l.pastille && <PastilleBlog />}
              </Link>
            ))}
            <ChoixLangue langue={langue} className="rounded-lg px-3 py-2 text-[15px] text-brun hover:bg-sable" />
            <Link
              href={lien(langue, "/demande")}
              className="mt-1 rounded-[24px] bg-white px-5 py-3 text-center text-[14px] font-semibold text-brun bouton-pop"
            >
              {devis}
            </Link>
          </div>
        </MenuMobile>
      </div>
    </header>
  );
}
