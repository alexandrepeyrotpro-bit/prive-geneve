import Link from "next/link";
import { getLangue } from "@/lib/langue";
import { lien, tr } from "@/lib/i18n";

export default async function PageIntrouvable() {
  const langue = await getLangue();
  return (
    <section className="mx-auto flex max-w-[720px] flex-col items-start gap-5 px-4 py-24 sm:px-8">
      <h1 className="text-[36px] font-bold text-brun">
        {tr(langue, "Cette page est partie trop tôt de la soirée.", "This page left the party early.")}
      </h1>
      <p className="text-[17px] text-texte-doux">
        {tr(
          langue,
          "Elle n'existe pas ou plus. Pas de panique, la fête continue ailleurs.",
          "It doesn't exist, or not any more. Don't panic, the party goes on elsewhere.",
        )}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Link href={lien(langue, "/lieux")} className="rounded-[32px] bg-white px-8 py-4 font-semibold text-brun bouton-pop">
          {tr(langue, "Voir les lieux", "See the venues")}
        </Link>
        <Link href={lien(langue, "/")} className="px-2 py-4 font-semibold text-brun underline-offset-4 hover:underline">
          {tr(langue, "Retour à l'accueil", "Back to the home page")}
        </Link>
      </div>
    </section>
  );
}
