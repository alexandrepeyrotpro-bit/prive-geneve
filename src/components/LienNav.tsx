"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Lien du menu principal, souligné quand on est sur sa rubrique (ou une de ses pages). */
export function LienNav({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  // Les pages françaises sont réécrites sous /fr côté serveur : on retire ce préfixe.
  const chemin = usePathname().replace(/^\/fr(?=\/|$)/, "") || "/";
  const rubrique = href.split("#")[0];
  const actif = !href.includes("#") && rubrique !== "/" && rubrique !== "/en" && (chemin === rubrique || chemin.startsWith(`${rubrique}/`));
  return (
    <Link
      href={href}
      aria-current={actif ? "page" : undefined}
      className={`${className ?? ""} ${actif ? "underline decoration-or decoration-2 underline-offset-[6px]" : ""}`}
    >
      {children}
    </Link>
  );
}
