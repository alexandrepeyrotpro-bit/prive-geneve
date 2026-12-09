"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Lien du logo : ramène en haut de la page, en douceur si on est déjà sur l'accueil. */
export function LienLogo({ className, children }: { className?: string; children: ReactNode }) {
  const chemin = usePathname();
  return (
    <Link
      href="/"
      className={className}
      onClick={(e) => {
        if (chemin === "/") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (window.location.hash) history.replaceState(null, "", "/");
        }
      }}
    >
      {children}
    </Link>
  );
}
