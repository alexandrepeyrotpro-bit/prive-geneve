import type { Metadata } from "next";
import Image from "next/image";
import { FormulaireCandidature } from "@/components/FormulaireCandidature";
import { OFFRE } from "@/lib/offre";

export const metadata: Metadata = {
  title: "Espace restaurants : rejoindre la sélection",
  description:
    "Recevez des demandes d'événements privés qualifiées à Genève. Abonnement mensuel, sans commission, shooting photo et vidéo inclus.",
};

const conteneur = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[120px]";

const AVANTAGES = [
  {
    titre: "Shooting photo et vidéo inclus",
    texte: "L'agence Akesso photographie et filme votre lieu dressé pour un événement. Votre fiche donne envie dès la première image.",
  },
  {
    titre: "Des demandes qualifiées",
    texte: "Occasion, date, nombre d'invités, budget : chaque demande arrive complète, directement dans votre boîte. Vous répondez avec votre offre.",
  },
  {
    titre: "Zéro commission",
    texte: "Un abonnement mensuel fixe. Ce que vous facturez à vos clients vous revient entièrement.",
  },
  {
    titre: "Une sélection, pas un annuaire",
    texte: "Nous choisissons les lieux avec soin. Vous n'êtes pas noyé parmi des centaines d'établissements.",
  },
];

const FAQ = [
  {
    q: "Combien de demandes vais-je recevoir ?",
    r: "Cela dépend de votre capacité, de vos prix et de la saison. Nous comptons chaque demande qui passe par notre formulaire et vous partageons ces chiffres.",
  },
  {
    q: "Que se passe-t-il après les mois offerts ?",
    r: `L'abonnement passe à ${OFFRE.prixMensuelCHF} CHF par mois. Nous vous prévenons avant la fin de la période offerte.`,
  },
  {
    q: "Qui répond aux clients ?",
    r: "Vous. Nous vous transmettons la demande, vous faites votre offre au client et gérez l'événement comme d'habitude.",
  },
];

export default function PageRestaurants() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brun-nuit">
        <Image
          src="/ambiance/chef.jpg"
          alt="Un chef en cuisine pendant un shooting Akesso"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brun-nuit/95 via-brun-moyen/80 to-brun-nuit/30" />
        <div className={`${conteneur} flex flex-col items-start gap-7 py-20 lg:py-[120px]`}>
          <p className="rounded-full bg-or px-4 py-1.5 text-[13px] font-semibold text-brun">
            Offre de lancement
          </p>
          <h1 className="max-w-[900px] text-[38px] leading-tight font-bold text-white sm:text-[52px]">
            Remplissez vos soirées privées avec des clients qui ont déjà choisi.
          </h1>
          <p className="max-w-[720px] text-[18px] text-creme-texte lg:text-[20px]">
            Inscription gratuite {OFFRE.periodeLancement}, et {OFFRE.moisOfferts} mois offerts pour
            les établissements qui nous rejoignent pendant ce mois.
          </p>
          <a
            href="#rejoindre"
            className="rounded-[32px] bg-white px-8 py-4 text-[16px] font-semibold text-brun hover:bg-sable bouton-pop-sombre"
          >
            Devenir partenaire
          </a>
        </div>
      </section>

      <section className="bg-creme">
        <div className={`${conteneur} flex flex-col gap-10 py-20`}>
          <h2 className="text-[28px] font-bold text-brun sm:text-[36px]">Ce que vous y gagnez</h2>
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {AVANTAGES.map((a, i) => (
              <li key={a.titre} className="flex flex-col gap-3">
                <span className="text-[40px] font-bold text-or">{i + 1}</span>
                <span className="text-[22px] font-semibold text-brun">{a.titre}</span>
                <span className="max-w-[480px] text-[16px] text-texte-doux">{a.texte}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${conteneur} grid grid-cols-1 items-center gap-10 py-20 lg:grid-cols-2`}>
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] font-bold text-brun sm:text-[36px]">Un tarif simple</h2>
            <p className="max-w-[520px] text-[17px] text-texte-doux">
              Pas de commission sur vos événements, pas de frais cachés. Un abonnement mensuel qui
              comprend votre fiche, le shooting Akesso et toutes les demandes reçues.
            </p>
          </div>
          <div className="flex flex-col gap-5 rounded-[24px] bg-brun p-8 text-white">
            <p className="text-[13px] font-semibold text-or">Abonnement partenaire</p>
            <p>
              <span className="text-[48px] font-bold">{OFFRE.prixMensuelCHF} CHF</span>
              <span className="text-[18px] text-creme-texte"> / mois</span>
            </p>
            <ul className="flex flex-col gap-2 text-[15px] text-creme-texte">
              <li>✓ Fiche lieu avec photos et vidéo Akesso</li>
              <li>✓ Demandes qualifiées illimitées</li>
              <li>✓ Statistiques : vues, demandes, événements</li>
              <li>✓ 0 % de commission</li>
            </ul>
            <p className="rounded-xl bg-or/20 px-4 py-3 text-[14px] text-white">
              <strong className="text-or">Lancement :</strong> inscription gratuite{" "}
              {OFFRE.periodeLancement}, puis {OFFRE.moisOfferts} mois offerts.
            </p>
          </div>
        </div>
      </section>

      <section id="rejoindre" className="scroll-mt-20 bg-brun">
        <div className={`${conteneur} grid grid-cols-1 gap-10 py-20 lg:grid-cols-[1fr_1.4fr]`}>
          <div className="flex flex-col gap-4">
            <h2 className="text-[30px] font-bold text-white sm:text-[40px]">Rejoindre la sélection</h2>
            <p className="max-w-[460px] text-[17px] text-creme-texte">
              Laissez-nous vos coordonnées : nous vous rappelons pour présenter la plateforme et
              planifier le shooting.
            </p>
            <dl className="mt-6 flex flex-col gap-5">
              {FAQ.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-white">{f.q}</dt>
                  <dd className="mt-1 text-[15px] text-creme-texte">{f.r}</dd>
                </div>
              ))}
            </dl>
          </div>
          <FormulaireCandidature />
        </div>
      </section>
    </>
  );
}
