"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Boutons flottants (finitions UX, 12 déc. 2026) :
 * - « Retour en haut » dès qu'on a fait défiler un écran et demi ;
 * - sur mobile, « Demander un devis » toujours à portée de pouce, sauf sur la page de demande,
 *   sur les fiches (elles ont déjà leur barre « Demander une offre ») et quand un formulaire est à l'écran.
 */
export function Finitions({ langue }: { langue: "fr" | "en" }) {
  const chemin = usePathname();
  const [defile, setDefile] = useState(false);
  const [formulaireVisible, setFormulaireVisible] = useState(false);
  const [barreFiche, setBarreFiche] = useState(false);

  // À chaque défilement : assez descendu pour les boutons ? un formulaire à l'écran (chargé tard ou non) ?
  useEffect(() => {
    let attente = 0;
    const calcul = () => {
      const h = window.innerHeight;
      setDefile(window.scrollY > h * 1.5);
      setFormulaireVisible(
        Array.from(document.querySelectorAll("main form")).some((f) => {
          const r = f.getBoundingClientRect();
          return r.bottom > 0 && r.top < h;
        }),
      );
      setBarreFiche(Boolean(document.querySelector(".barre-offre")));
    };
    const surDefilement = () => {
      cancelAnimationFrame(attente);
      attente = requestAnimationFrame(calcul);
    };
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });
    window.addEventListener("resize", surDefilement);
    return () => {
      cancelAnimationFrame(attente);
      window.removeEventListener("scroll", surDefilement);
      window.removeEventListener("resize", surDefilement);
    };
  }, [chemin]);

  // Impression : les FAQ repliées s'ouvrent pour que les réponses sortent sur papier.
  useEffect(() => {
    const ouvrir = () =>
      document.querySelectorAll<HTMLDetailsElement>("main details:not([open])").forEach((d) => {
        d.open = true;
        d.dataset.ouvertImpression = "1";
      });
    const refermer = () =>
      document.querySelectorAll<HTMLDetailsElement>("main details[data-ouvert-impression]").forEach((d) => {
        d.open = false;
        delete d.dataset.ouvertImpression;
      });
    window.addEventListener("beforeprint", ouvrir);
    window.addEventListener("afterprint", refermer);
    return () => {
      window.removeEventListener("beforeprint", ouvrir);
      window.removeEventListener("afterprint", refermer);
    };
  }, []);

  const t = (fr: string, en: string) => (langue === "en" ? en : fr);
  const pageDemande = /\/demande(\/|$)/.test(chemin);
  const devisVisible = defile && !pageDemande && !barreFiche && !formulaireVisible;
  const lienDemande = `${langue === "en" ? "/en" : ""}/demande?source=bouton-flottant`;

  return (
    <div
      className={`imprimer-non pointer-events-none fixed inset-x-0 z-40 flex items-end justify-between gap-3 px-4 sm:px-6 ${
        barreFiche ? "bottom-[calc(6rem+env(safe-area-inset-bottom))] lg:bottom-6" : "bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-6"
      }`}
    >
      <Link
        href={lienDemande}
        tabIndex={devisVisible ? undefined : -1}
        aria-hidden={devisVisible ? undefined : true}
        className={`rounded-[32px] bg-creme px-5 py-3 text-[15px] font-semibold text-brun shadow-[0_14px_30px_-6px_rgba(0,0,0,0.85)] transition-all duration-300 hover:bg-sable bouton-pop lg:hidden ${
          devisVisible ? "pointer-events-auto translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {t("Demander un devis", "Get a quote")}
      </Link>
      <button
        type="button"
        onClick={() => {
          const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduit ? "auto" : "smooth" });
          document.getElementById("contenu")?.focus({ preventScroll: true });
        }}
        tabIndex={defile ? undefined : -1}
        aria-hidden={defile ? undefined : true}
        aria-label={t("Retour en haut de la page", "Back to top")}
        title={t("Retour en haut", "Back to top")}
        className={`ml-auto grid size-12 place-items-center rounded-full bg-creme text-brun shadow-[0_14px_30px_-6px_rgba(0,0,0,0.85)] transition-all duration-300 hover:bg-sable bouton-pop ${
          defile ? "pointer-events-auto translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}

/** Barre de progression de lecture, en haut de l'écran (articles du blog). */
export function BarreLecture({ cible = "article" }: { cible?: string }) {
  const [avance, setAvance] = useState(0);
  useEffect(() => {
    const el = document.querySelector(cible);
    if (!el) return;
    let attente = 0;
    const calcul = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setAvance(total <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / total)));
    };
    const surDefilement = () => {
      cancelAnimationFrame(attente);
      attente = requestAnimationFrame(calcul);
    };
    calcul();
    window.addEventListener("scroll", surDefilement, { passive: true });
    window.addEventListener("resize", surDefilement);
    return () => {
      cancelAnimationFrame(attente);
      window.removeEventListener("scroll", surDefilement);
      window.removeEventListener("resize", surDefilement);
    };
  }, [cible]);
  return (
    <div aria-hidden className="imprimer-non pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div
        className="h-full origin-left bg-gradient-to-r from-or to-jaune"
        style={{ transform: `scaleX(${avance})` }}
      />
    </div>
  );
}

/** Bouton « Copier » : copie un texte (ou l'adresse de la page) et confirme pendant 2 s. */
export function BoutonCopier({
  texte,
  libelle,
  libelleCopie,
  className = "",
}: {
  /** Texte à copier ; par défaut, l'adresse de la page sans paramètres. */
  texte?: string;
  libelle: string;
  libelleCopie: string;
  className?: string;
}) {
  const [copie, setCopie] = useState(false);
  useEffect(() => {
    if (!copie) return;
    const id = setTimeout(() => setCopie(false), 2000);
    return () => clearTimeout(id);
  }, [copie]);
  return (
    <button
      type="button"
      onClick={async () => {
        const valeur = texte ?? `${window.location.origin}${window.location.pathname}`;
        try {
          await navigator.clipboard.writeText(valeur);
        } catch {
          // Navigateurs sans presse-papiers : sélection manuelle via une invite.
          window.prompt("", valeur);
          return;
        }
        setCopie(true);
      }}
      className={`imprimer-non inline-flex items-center gap-1.5 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {copie ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>}
      </svg>
      <span aria-live="polite">{copie ? libelleCopie : libelle}</span>
    </button>
  );
}

/** Bouton « Imprimer » : la mise en page d'impression est dans globals.css (@media print). */
export function BoutonImprimer({ libelle, className = "" }: { libelle: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={`imprimer-non inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2" />
        <rect x="6" y="14" width="12" height="7" rx="1" />
      </svg>
      {libelle}
    </button>
  );
}
