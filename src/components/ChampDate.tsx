"use client";

import { useEffect, useRef } from "react";
import { dateMinimaleEvenement } from "@/lib/dates";

/** Champ date de la barre de recherche : pas de date à moins de 48 h (calculée dans le navigateur). */
export function ChampDate({ className }: { className?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.min = dateMinimaleEvenement();
  }, []);
  return <input ref={ref} type="date" name="date" className={className} />;
}
