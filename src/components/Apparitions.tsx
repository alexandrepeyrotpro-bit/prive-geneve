"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Blocs qui apparaissent en fondu quand on les fait défiler jusqu'à l'écran. */
const CIBLES = "main :is(h2, h3, p, li, figure, form, article, blockquote, table, img, video)";

/**
 * Animations d'apparition au défilement, sur tout le site (demandées par Alexandre le 10 déc. 2026).
 * Seuls les éléments sous la ligne de flottaison sont animés : rien ne clignote au chargement.
 */
export function Apparitions() {
  const chemin = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main) return;

    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) {
            e.target.classList.add("apparu");
            observateur.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Éléments déjà vus par CET effet. Un ancien effet (page précédente) a pu préparer des blocs
    // de la nouvelle page pendant la navigation, puis être débranché : on les reprend ici,
    // sinon ils restent invisibles (bug de la fiche Alma, 14 déc. 2026).
    const vus = new WeakSet<Element>();

    const preparer = () => {
      const hauteur = window.innerHeight;
      for (const el of main.querySelectorAll<HTMLElement>(CIBLES)) {
        if (vus.has(el)) continue;
        vus.add(el);
        if (el.classList.contains("apparition")) {
          if (!el.classList.contains("apparu")) observateur.observe(el);
          continue;
        }
        // Un seul niveau d'animation : pas d'élément animé dans un bloc déjà animé.
        if (el.parentElement?.closest(".apparition")) continue;
        if (el.getBoundingClientRect().top < hauteur) continue;
        // Cartes d'une même liste : léger décalage en cascade.
        const freres = el.tagName === "LI" ? Array.from(el.parentElement?.children ?? []) : [];
        const rang = Math.max(0, freres.indexOf(el));
        el.style.setProperty("--delai", `${Math.min(rang % 5, 4) * 80}ms`);
        el.classList.add("apparition");
        observateur.observe(el);
      }
    };

    preparer();
    // Contenu chargé après coup (streaming, onglets) : on le prépare aussi.
    let attente = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(attente);
      attente = requestAnimationFrame(preparer);
    });
    mutations.observe(main, { childList: true, subtree: true });

    return () => {
      observateur.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(attente);
    };
  }, [chemin]);

  return null;
}
