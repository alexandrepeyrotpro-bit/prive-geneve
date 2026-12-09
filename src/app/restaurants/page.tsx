import type { Metadata } from "next";
import Image from "next/image";
import { FormulaireCandidature } from "@/components/FormulaireCandidature";
import { OFFRE } from "@/lib/offre";
import { VENUES } from "@/lib/venues";

/** Places d'inscription gratuite restantes : 30 moins les restaurants et bars présents sur la page Lieux. */
const inscrits = VENUES.length;
const restantes = Math.max(0, OFFRE.placesGratuites - inscrits);

export const metadata: Metadata = {
  title: "Espace restaurants : rejoindre la sélection",
  description:
    "Recevez des demandes d'événements privés qualifiées à Genève. Abonnement mensuel, sans commission, shooting photo inclus.",
};

const conteneur = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[120px]";

const AVANTAGES = [
  {
    titre: "Shooting photo inclus",
    texte: "L'agence Akesso photographie votre lieu dressé pour un événement (1 h, 5 photos livrées pour votre communication). Votre fiche donne faim dès la première image (on décline toute responsabilité).",
  },
  {
    titre: "Des demandes qualifiées",
    texte: "Occasion, date, nombre d'invités, budget : chaque demande arrive complète, directement dans votre boîte. Vous répondez avec votre offre. Fini les « on serait une trentaine, c'est combien ? ».",
  },
  {
    titre: "Zéro commission",
    texte: "Un abonnement mensuel fixe. Ce que vous facturez à vos clients vous revient entièrement. Oui, jusqu'au dernier centime.",
  },
  {
    titre: "Une sélection, pas un annuaire",
    texte: "Nous choisissons les lieux avec soin. Vous n'êtes pas noyé parmi des centaines d'établissements, ni perdu à la page 37 d'un annuaire.",
  },
];

const FAQ = [
  {
    q: "Combien de demandes vais-je recevoir ?",
    r: "Cela dépend de votre capacité, de vos prix et de la saison (décembre, accrochez-vous). Nous comptons chaque demande qui passe par notre formulaire et vous partageons ces chiffres.",
  },
  {
    q: "Que se passe-t-il après les mois offerts ?",
    r: "L'abonnement mensuel démarre ensuite. Nous vous prévenons avant la fin de la période offerte : pas de mauvaise surprise, ce n'est pas notre genre.",
  },
  {
    q: "Qui répond aux clients ?",
    r: "Vous. Nous vous transmettons la demande, vous faites votre offre au client et gérez l'événement comme d'habitude. Nous, on se contente d'applaudir.",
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
            Remplissez vos soirées privées avec des clients qui ont déjà choisi. Et qui ont faim.
          </h1>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <p className="max-w-[560px] text-[18px] text-creme-texte lg:text-[20px]">
              <strong className="text-white">
                Inscription gratuite pour les {OFFRE.placesGratuites} premiers établissements
              </strong>{" "}
              (shooting photo d&apos;1 h compris, {OFFRE.prixInscriptionCHF} CHF habituellement), et{" "}
              {OFFRE.moisOfferts} mois d&apos;abonnement offerts aux inscrits du mois de lancement.
            </p>
            <Compteur />
          </div>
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
          <h2 className="text-[28px] font-bold text-brun sm:text-[36px]">Ce que vous y gagnez (à part des clients)</h2>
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
            <h2 className="text-[28px] font-bold text-brun sm:text-[36px]">Un tarif simple, sans astérisque</h2>
            <p className="max-w-[520px] text-[17px] text-texte-doux">
              Pas de commission sur vos événements, pas de frais cachés au fond d&apos;un tiroir. Un
              abonnement mensuel qui comprend votre fiche, le shooting Akesso et toutes les demandes reçues.
            </p>
          </div>
          <div className="flex flex-col gap-5 rounded-[24px] bg-brun p-8 text-white">
            <p className="text-[13px] font-semibold text-or">Abonnement partenaire</p>
            <p>
              {/* Prix masqué pour l'instant (Alexandre, 9 déc. 2026) : faux chiffre flouté, le vrai n'est pas dans le HTML. */}
              <span className="sr-only">Prix communiqué prochainement</span>
              <span aria-hidden className="select-none text-[48px] font-bold blur-[10px]">
                000 CHF
              </span>
              <span className="text-[18px] text-creme-texte"> / mois</span>
            </p>
            <ul className="flex flex-col gap-2 text-[15px] text-creme-texte">
              <li>✓ Fiche lieu avec photos Akesso</li>
              <li>✓ Demandes qualifiées illimitées</li>
              <li>✓ Statistiques : vues, demandes, événements</li>
              <li>✓ 0 % de commission</li>
            </ul>
            <p className="rounded-xl bg-or/20 px-4 py-3 text-[14px] text-white">
              <strong className="text-or">Lancement :</strong> inscription gratuite pour les{" "}
              {OFFRE.placesGratuites} premiers établissements ({restantes} places restantes), puis{" "}
              {OFFRE.moisOfferts} mois offerts.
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
              planifier le shooting. Promis, on ne vous vendra pas de cuisine équipée.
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

function Compteur() {
  const pris = OFFRE.placesGratuites - restantes;
  return (
    <div className="flex w-full max-w-[240px] shrink-0 flex-col gap-2 rounded-2xl border-2 border-creme-texte/40 bg-brun-nuit/60 px-5 py-4">
      <p className="flex items-baseline gap-1.5 text-white">
        <span className="font-logo text-[44px] leading-none text-jaune">{restantes}</span>
        <span className="text-[15px]">places gratuites restantes sur {OFFRE.placesGratuites}</span>
      </p>
      <div
        className="h-2 overflow-hidden rounded-full bg-white/15"
        role="progressbar"
        aria-label="Places gratuites déjà prises"
        aria-valuemin={0}
        aria-valuemax={OFFRE.placesGratuites}
        aria-valuenow={pris}
      >
        <div className="h-full rounded-full bg-or" style={{ width: `${(pris / OFFRE.placesGratuites) * 100}%` }} />
      </div>
      <p className="text-[12px] text-creme-texte">{pris} restaurants et bars déjà inscrits</p>
    </div>
  );
}
