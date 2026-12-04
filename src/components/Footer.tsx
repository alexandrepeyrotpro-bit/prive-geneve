import Link from "next/link";
import { MARQUE } from "@/lib/marque";

export function Footer() {
  return (
    <footer className="bg-brun-nuit">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-10 sm:flex-row sm:items-start sm:justify-between sm:px-8 lg:px-[120px]">
        <Link href="/" className="font-logo text-[18px] tracking-[0.3em] text-white uppercase">
          {MARQUE}
        </Link>
        <div className="flex flex-col gap-2 text-[14px] text-etiquette sm:items-end">
          <span>Un projet Akesso</span>
          <Link href="/restaurants" className="hover:text-creme-texte">
            Espace restaurants
          </Link>
        </div>
      </div>
    </footer>
  );
}
