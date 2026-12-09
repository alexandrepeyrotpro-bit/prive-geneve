"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/** Lien du logo : ramène en haut de la page, en douceur si on est déjà sur l'accueil. */
export function LienLogo({ href = "/", className, children }: { href?: string; className?: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={className}
      onClick={(e) => {
        if (window.location.pathname === href) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (window.location.hash) history.replaceState(null, "", href);
        }
      }}
    >
      {children}
    </Link>
  );
}
