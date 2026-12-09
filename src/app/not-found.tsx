import Link from "next/link";

export default function PageIntrouvable() {
  return (
    <section className="mx-auto flex max-w-[720px] flex-col items-start gap-5 px-4 py-24 sm:px-8">
      <h1 className="text-[36px] font-bold text-brun">Cette page est partie trop tôt de la soirée.</h1>
      <p className="text-[17px] text-texte-doux">Elle n&apos;existe pas ou plus. Pas de panique, la fête continue ailleurs.</p>
      <Link href="/" className="rounded-[32px] bg-white px-8 py-4 font-semibold text-brun bouton-pop">
        Retour à l&apos;accueil
      </Link>
    </section>
  );
}
