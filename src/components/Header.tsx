import Link from "next/link";
import { LienNav } from "./LienNav";
import { LienLogo } from "./LienLogo";
import { Logo } from "./Logo";
import { PastilleBlog } from "./Nouveau";
import { ChoixLangue } from "./ChoixLangue";
import { MenuMobile } from "./MenuMobile";
import { ChoixTheme } from "./ChoixTheme";
import { getLangue } from "@/lib/langue";
import { lien, tr } from "@/lib/i18n";

export async function Header() {
  const langue = await getLangue();
  const LIENS: { href: string; label: string; pastille?: boolean }[] = [
    { href: lien(langue, "/lieux"), label: tr(langue, "Lieux partenaires", "Partner venues") },
    { href: lien(langue, "/agenda"), label: tr(langue, "Agenda", "What's on") },
    { href: lien(langue, "/blog"), label: "Blog", pastille: true },
  ];
  // « Comment ça marche » et « Espace restaurants » regroupés dans un seul menu (Alexandre, 14 déc. 2026).
  const FONCTIONNEMENT = {
    label: tr(langue, "Comment ça marche", "How it works"),
    liens: [
      { href: lien(langue, "/#comment-ca-marche"), label: tr(langue, "Pour organiser un événement", "Planning an event") },
      { href: lien(langue, "/restaurants"), label: tr(langue, "Espace restaurants", "For restaurants") },
    ],
  };
  const devis = tr(langue, "Demander un devis", "Get a quote");
  return (
    <header className="sticky top-0 z-30 bg-creme/95 shadow-[0_14px_28px_-6px_rgba(0,0,0,0.6)] backdrop-blur">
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
            by <span className="font-semibold underline underline-offset-2">Akesso Agency</span>
          </a>
        </div>

        <nav
          aria-label={tr(langue, "Navigation principale", "Main navigation")}
          className="hidden items-center gap-5 lg:flex xl:gap-9"
        >
          {LIENS.map((l) => (
            <LienNav
              key={l.href}
              href={l.href}
              className="whitespace-nowrap text-[15px] text-brun hover:text-texte-doux"
            >
              {l.label}
              {l.pastille && <PastilleBlog />}
            </LienNav>
          ))}
          {/* Menu déroulant sans JavaScript : s'ouvre au survol et au clavier. */}
          <div className="group relative">
            <Link
              href={FONCTIONNEMENT.liens[0].href}
              aria-haspopup="true"
              className="flex items-center gap-1 whitespace-nowrap text-[15px] text-brun hover:text-texte-doux"
            >
              {FONCTIONNEMENT.label}
              <span aria-hidden className="text-[10px] transition-transform group-hover:rotate-180 group-focus-within:rotate-180">
                ▼
              </span>
            </Link>
            <div className="invisible absolute top-full left-1/2 z-40 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="flex w-64 flex-col gap-1 rounded-2xl bg-creme p-3 shadow-[0_18px_40px_-8px_rgba(0,0,0,0.85)]">
                {FONCTIONNEMENT.liens.map((l) => (
                  <LienNav
                    key={l.href}
                    href={l.href}
                    className="rounded-lg px-3 py-2 text-[15px] whitespace-nowrap text-brun hover:bg-sable"
                  >
                    {l.label}
                  </LienNav>
                ))}
              </div>
            </div>
          </div>
          <ChoixLangue langue={langue} className="whitespace-nowrap text-[13px] text-brun hover:text-texte-doux" />
          <ChoixTheme langue={langue} className="text-brun hover:text-texte-doux" />
          <Link
            href={lien(langue, "/demande")}
            className="whitespace-nowrap rounded-[24px] bg-creme px-5 py-3 text-[14px] font-semibold text-brun bouton-pop"
          >
            {devis}
          </Link>
        </nav>

        {/* Menu mobile sans JavaScript */}
        <MenuMobile className="group relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border-2 border-brun bg-creme px-4 py-2 text-sm font-semibold text-brun [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 mt-2 flex w-64 flex-col gap-1 rounded-2xl bg-creme p-3 shadow-[0_18px_40px_-8px_rgba(0,0,0,0.85)]">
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
            <p className="mt-1 px-3 pt-2 text-[12px] font-semibold tracking-wide text-texte-doux uppercase">
              {FONCTIONNEMENT.label}
            </p>
            {FONCTIONNEMENT.liens.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-[15px] text-brun hover:bg-sable">
                {l.label}
              </Link>
            ))}
            <ChoixLangue langue={langue} className="rounded-lg px-3 py-2 text-[15px] text-brun hover:bg-sable" />
            <ChoixTheme langue={langue} className="rounded-lg px-3 py-2 text-left text-[15px] text-brun hover:bg-sable" />
            <Link
              href={lien(langue, "/demande")}
              className="mt-1 rounded-[24px] bg-creme px-5 py-3 text-center text-[14px] font-semibold text-brun bouton-pop"
            >
              {devis}
            </Link>
          </div>
        </MenuMobile>
      </div>
    </header>
  );
}
