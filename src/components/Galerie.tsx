"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Venue } from "@/lib/venues";
import { tr, type Langue } from "@/lib/i18n";
import { PhotoProvisoire } from "./PhotoProvisoire";

const VISIBLES = 5;

/**
 * Galerie de la fiche lieu : une grande photo et quatre petites ; s'il y en a plus,
 * la dernière vignette affiche « +N photos ». Un clic ouvre la visionneuse plein écran.
 */
export function Galerie({ venue, langue = "fr" }: { venue: Venue; langue?: Langue }) {
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const photos = venue.photos ?? [];
  const [index, setIndex] = useState<number | null>(null);
  const dialogue = useRef<HTMLDialogElement>(null);

  const ouvrir = (i: number) => {
    setIndex(i);
    dialogue.current?.showModal();
  };
  const fermer = useCallback(() => dialogue.current?.close(), []);
  const aller = useCallback(
    (pas: number) => setIndex((i) => (i === null ? i : (i + pas + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const touche = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") aller(1);
      if (e.key === "ArrowLeft") aller(-1);
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, [index, aller]);

  // Balayage sur mobile.
  const depart = useRef<number | null>(null);

  if (photos.length === 0) {
    return (
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2">
        <PhotoProvisoire
          teinte={venue.teinte}
          legende={t("Photos Akesso à venir", "Akesso photos coming soon")}
          className="col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto"
        />
        <PhotoProvisoire teinte="#e3d5c0" className="aspect-square" />
        <PhotoProvisoire teinte="#efe6d8" className="aspect-square" />
        <PhotoProvisoire teinte="#d9c9b2" className="aspect-square" />
        <PhotoProvisoire teinte="#e3d5c0" className="aspect-square" />
      </div>
    );
  }

  const visibles = photos.slice(0, VISIBLES);
  const reste = photos.length - VISIBLES;
  // Deux photos seulement : deux grands visuels côte à côte (sinon la grille reste à moitié vide).
  const duo = photos.length === 2;
  // Trois photos : les deux petites prennent chacune toute une demi-largeur sur ordinateur.
  const trio = photos.length === 3;
  const courante = index === null ? null : photos[index];

  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2">
        {visibles.map((p, i) => {
          const derniere = i === visibles.length - 1 && reste > 0;
          return (
            <button
              key={p.src}
              type="button"
              onClick={() => ouvrir(i)}
              aria-label={
                derniere
                  ? t(`Voir les ${photos.length} photos`, `See all ${photos.length} photos`)
                  : t(`Agrandir la photo : ${p.alt}`, `Enlarge photo: ${p.alt}`)
              }
              className={`group relative cursor-zoom-in overflow-hidden rounded-[16px] bg-taupe ${
                duo
                  ? "col-span-2 aspect-[4/3] lg:row-span-2"
                  : i === 0
                    ? "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto"
                    : trio
                      ? "aspect-square lg:col-span-2 lg:aspect-[2/1]"
                      : "aspect-square"
              }`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority={i === 0}
                sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {derniere ? (
                <span className="absolute inset-0 flex items-center justify-center bg-brun-nuit/55 text-[18px] font-semibold text-white">
                  {t(`+${reste} photo${reste > 1 ? "s" : ""}`, `+${reste} photo${reste > 1 ? "s" : ""}`)}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogue}
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) fermer();
        }}
        aria-label={t(`Photos de ${venue.nom}`, `Photos of ${venue.nom}`)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-brun-nuit/95 p-0 text-white backdrop:bg-black/60"
      >
        {courante ? (
          <div
            className="relative flex h-full w-full items-center justify-center"
            onTouchStart={(e) => (depart.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (depart.current === null) return;
              const dx = e.changedTouches[0].clientX - depart.current;
              if (Math.abs(dx) > 40) aller(dx < 0 ? 1 : -1);
              depart.current = null;
            }}
          >
            <div className="relative h-[78vh] w-[92vw] max-w-[1200px]" onClick={fermer}>
              <Image key={courante.src} src={courante.src} alt={courante.alt} fill sizes="92vw" className="object-contain" />
            </div>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[14px] text-creme-texte">
              {(index ?? 0) + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={fermer}
              className="absolute top-4 right-4 rounded-full bg-white/10 px-4 py-2 text-[15px] font-semibold hover:bg-white/20"
            >
              {t("Fermer", "Close")} ✕
            </button>
            {photos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => aller(-1)}
                  aria-label={t("Photo précédente", "Previous photo")}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-[22px] hover:bg-white/20 sm:left-6"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => aller(1)}
                  aria-label={t("Photo suivante", "Next photo")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-[22px] hover:bg-white/20 sm:right-6"
                >
                  ›
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
