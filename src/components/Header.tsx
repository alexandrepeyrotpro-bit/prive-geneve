import Link from "next/link";
import { MARQUE } from "@/lib/marque";

const LIENS = [
  { href: "/#occasions", label: "Occasions" },
  { href: "/lieux", label: "Lieux" },
  { href: "/#comment-ca-marche", label: "Comment ça marche" },
  { href: "/restaurants", label: "Espace restaurants" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-creme/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-8 lg:px-[120px] lg:py-6">
        <Link href="/" className="font-logo text-[20px] tracking-[0.3em] text-brun uppercase lg:text-[24px]">
          {MARQUE}
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-9 lg:flex">
          {LIENS.map((l) => (
            <Link key={l.href} href={l.href} className="text-[15px] text-brun hover:text-texte-doux">
              {l.label}
            </Link>
          ))}
          <Link
            href="/demande"
            className="rounded-[24px] bg-brun px-5 py-3 text-[14px] font-semibold text-white hover:bg-brun-moyen"
          >
            Demander un devis
          </Link>
        </nav>

        {/* Menu mobile sans JavaScript */}
        <details className="group relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-brun/20 px-4 py-2 text-sm font-semibold text-brun [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 mt-2 flex w-64 flex-col gap-1 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-brun/10">
            {LIENS.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-[15px] text-brun hover:bg-sable">
                {l.label}
              </Link>
            ))}
            <Link
              href="/demande"
              className="mt-1 rounded-[24px] bg-brun px-5 py-3 text-center text-[14px] font-semibold text-white"
            >
              Demander un devis
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
