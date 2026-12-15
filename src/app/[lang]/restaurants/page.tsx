import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { BoutonCopier } from "@/components/Finitions";
import Image from "next/image";
import { FormulaireCandidature } from "@/components/FormulaireCandidature";
import { FORMULES, OFFRE } from "@/lib/offre";
import { getLangue } from "@/lib/langue";
import { alternates, tr, type Langue } from "@/lib/i18n";
import { EMAIL_CONTACT } from "@/lib/marque";
import { openGraph } from "@/lib/seo";


export async function generateMetadata(): Promise<Metadata> {
  const langue = await getLangue();
  return {
    title: tr(langue, "Espace restaurants : rejoindre la sélection", "For restaurants: join the selection"),
    description: tr(
      langue,
      "Recevez des demandes d'événements privés qualifiées à Genève. 3 premiers mois offerts sans engagement, puis abonnement dès 69 CHF par mois, sans commission.",
      "Get qualified private event requests in Geneva. First 3 months free with no commitment, then a subscription from CHF 69 a month, no commission.",
    ),
    alternates: alternates(langue, "/restaurants"),
    openGraph: openGraph(langue, "/restaurants"),
  };
}

const conteneur = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[120px]";

const AVANTAGES = {
  fr: [
    {
      titre: "Vos photos, ou les nôtres",
      texte: `Envoyez-nous vos photos et nous créons votre fiche. Vous préférez des images pro ? L'agence Akesso vient photographier votre lieu et vos plats, en option à ${OFFRE.prixShootingCHF} CHF (${OFFRE.photosLieu} photos du lieu et ${OFFRE.photosPlats} photos de plats, livrées pour votre communication). Votre fiche donne faim dès la première image (on décline toute responsabilité).`,
    },
    {
      titre: "Des demandes qualifiées",
      texte: "Occasion, date, nombre d'invités, budget : chaque demande arrive complète, directement dans votre boîte. Vous répondez avec votre offre. Fini les « on serait une trentaine, c'est combien ? ».",
    },
    {
      titre: "Zéro commission",
      texte: "Un abonnement fixe. Ce que vous facturez à vos clients vous revient entièrement. Oui, jusqu'au dernier centime.",
    },
    {
      titre: "Une sélection, pas un annuaire",
      texte: "Nous choisissons les lieux avec soin. Vous n'êtes pas noyé parmi des centaines d'établissements, ni perdu à la page 37 d'un annuaire.",
    },
  ],
  en: [
    {
      titre: "Your photos, or ours",
      texte: `Send us your photos and we create your page. Prefer professional pictures? The Akesso agency photographs your venue and your dishes, as an option for CHF ${OFFRE.prixShootingCHF} (${OFFRE.photosLieu} venue photos and ${OFFRE.photosPlats} dish photos, delivered for your own marketing). Your page makes people hungry from the very first picture (we accept no liability).`,
    },
    {
      titre: "Qualified requests",
      texte: "Occasion, date, number of guests, budget: every request arrives complete, straight to your inbox. You reply with your offer. No more “there'll be about thirty of us, how much?”.",
    },
    {
      titre: "Zero commission",
      texte: "One fixed subscription. Whatever you charge your guests is yours to keep. Yes, down to the last centime.",
    },
    {
      titre: "A selection, not a directory",
      texte: "We choose our venues with care. You won't be drowned among hundreds of places, or lost on page 37 of a directory.",
    },
  ],
};

const FAQ = {
  fr: [
    {
      q: "Combien de demandes vais-je recevoir ?",
      r: "Cela dépend de votre capacité, de vos prix et de la saison (décembre, accrochez-vous). Nous comptons chaque demande qui passe par notre formulaire et vous partageons ces chiffres.",
    },
    {
      q: "Que se passe-t-il après les 3 mois offerts ?",
      r: "Pendant les 3 premiers mois, vous êtes libre d'arrêter à tout moment, sans frais. Ensuite, l'abonnement de la formule choisie est facturé chaque mois. Pour arrêter, un simple préavis de 2 mois suffit. Nous vous prévenons avant la fin de la période offerte : pas de mauvaise surprise, ce n'est pas notre genre.",
    },
    {
      q: "Comment se passe la facturation ?",
      r: `Mois par mois, sans paiement annuel : ${FORMULES[0].prixMensuelCHF} CHF par mois pour Apéro, ${FORMULES[1].prixMensuelCHF} CHF par mois pour Grand Cru. Pour arrêter, vous nous prévenez 2 mois à l'avance, c'est tout.`,
    },
    {
      q: "Qui répond aux clients ?",
      r: "Vous. Nous vous transmettons la demande, vous faites votre offre au client et gérez l'événement comme d'habitude. Nous, on se contente d'applaudir.",
    },
  ],
  en: [
    {
      q: "How many requests will I get?",
      r: "It depends on your capacity, your prices and the season (December: brace yourself). We count every request that comes through our form and share the numbers with you.",
    },
    {
      q: "What happens after the 3 free months?",
      r: "During the first 3 months you can stop at any time, at no cost. After that, the plan you chose is billed monthly. To stop, just give 2 months' notice. We'll let you know before the free period ends: no nasty surprises, that's not our style.",
    },
    {
      q: "How does billing work?",
      r: `Month by month, no yearly payment: CHF ${FORMULES[0].prixMensuelCHF} a month for Apéro, CHF ${FORMULES[1].prixMensuelCHF} a month for Grand Cru. To stop, just let us know 2 months ahead, that's all.`,
    },
    {
      q: "Who replies to the guests?",
      r: "You do. We pass the request on, you send the guest your offer and run the event as usual. We just stand there and applaud.",
    },
  ],
};

export default async function PageRestaurants() {
  const langue = await getLangue();
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brun-nuit">
        <Image
          src="/ambiance/chef.jpg"
          alt={t("Un chef en cuisine pendant un shooting Akesso", "A chef in the kitchen during an Akesso photo shoot")}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brun-nuit/95 via-brun-nuit/75 to-brun-nuit/30" />
        <div className={`${conteneur} flex flex-col items-start gap-7 py-20 lg:py-[120px]`}>
          <p className="rounded-full bg-or px-4 py-1.5 text-[13px] font-semibold text-brun">
            {t("Offre de lancement", "Launch offer")}
          </p>
          <h1 className="max-w-[900px] text-[38px] leading-tight font-bold text-white sm:text-[52px]">
            {t(
              "Remplissez vos soirées privées avec des clients qui ont déjà choisi. Et qui ont faim.",
              "Fill your private evenings with guests who have already made up their minds. And who are hungry.",
            )}
          </h1>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <p className="max-w-[560px] text-[18px] text-creme-texte lg:text-[20px]">
              <strong className="text-white">
                {t(
                  `Les ${OFFRE.moisOfferts} premiers mois sont offerts, sans engagement.`,
                  `Your first ${OFFRE.moisOfferts} months are free, with no commitment.`,
                )}
              </strong>{" "}
              {t(
                `Ensuite, abonnement mensuel dès ${FORMULES[0].prixMensuelCHF} CHF par mois. Zéro commission sur vos événements.`,
                `After that, a monthly subscription from CHF ${FORMULES[0].prixMensuelCHF} a month. Zero commission on your events.`,
              )}
            </p>
          </div>
          <a
            href="#rejoindre"
            className="rounded-[32px] bg-creme px-8 py-4 text-[16px] font-semibold text-brun hover:bg-sable bouton-pop-sombre"
          >
            {t("Devenir partenaire", "Become a partner")}
          </a>
        </div>
      </section>

      <section className="bg-creme">
        <div className={`${conteneur} flex flex-col gap-10 py-20`}>
          <h2 className="text-[28px] font-bold text-brun sm:text-[36px]">{t("Ce que vous y gagnez (à part des clients)", "What's in it for you (apart from guests)")}</h2>
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {AVANTAGES[langue].map((a, i) => (
              <li key={a.titre} className="flex flex-col gap-3">
                <span className="text-[40px] font-bold text-or">{i + 1}</span>
                <span className="text-[22px] font-semibold text-brun">{a.titre}</span>
                <span className="max-w-[480px] text-[16px] text-texte-doux">{a.texte}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Formules langue={langue} />

      <section id="rejoindre" className="scroll-mt-20 bg-brun-nuit">
        <div className={`${conteneur} grid grid-cols-1 gap-10 py-20 lg:grid-cols-[1fr_1.4fr]`}>
          <div className="flex flex-col gap-4">
            <h2 className="text-[30px] font-bold text-white sm:text-[40px]">{t("Rejoindre la sélection", "Join the selection")}</h2>
            <p className="max-w-[460px] text-[17px] text-creme-texte">
              {t(
                "Laissez-nous vos coordonnées : nous vous rappelons pour présenter la plateforme et créer votre fiche. Promis, on ne vous vendra pas de cuisine équipée.",
                "Leave us your details: we'll call you back to present the platform and create your page. And no, we won't try to sell you a fitted kitchen.",
              )}
            </p>
            <p className="text-[15px] text-creme-texte">
              {t("Une question avant de vous lancer ? Écrivez-nous à ", "A question before you sign up? Email us at ")}
              <a href={`mailto:${EMAIL_CONTACT}`} className="font-semibold text-white underline underline-offset-4">
                {EMAIL_CONTACT}
              </a>{" "}
              <BoutonCopier
                texte={EMAIL_CONTACT}
                libelle={t("Copier", "Copy")}
                libelleCopie={t("Copié !", "Copied!")}
                className="ml-1 align-middle text-[13px] font-semibold text-creme-texte hover:text-white"
              />
            </p>
            <div className="mt-6">
              <Faq questions={FAQ[langue]} sombre />
            </div>
          </div>
          <FormulaireCandidature langue={langue} />
        </div>
      </section>
    </>
  );
}

const INCLUS = {
  apero: {
    fr: [
      "Création de votre fiche lieu par nos soins, à partir des photos que vous nous envoyez",
      "Demandes d'événements qualifiées illimitées, transmises par e-mail",
      "Espace statistiques : vues, demandes, événements",
      "0 % de commission sur vos événements",
    ],
    en: [
      "We create your venue page, using the photos you send us",
      "Unlimited qualified event requests, sent by email",
      "Stats area: views, requests, events",
      "0% commission on your events",
    ],
  },
  "grand-cru": {
    fr: [
      "Tout ce que comprend Apéro",
      "Votre lieu en tête des résultats sur Tchintchin",
      "Accès à l'agenda du site : vos événements y sont publiés",
      "Un article de blog sur votre lieu chaque mois, rédigé par nos soins",
      "Votre vidéo diffusée une à deux fois par mois sur la page d'accueil de Tchintchin",
    ],
    en: [
      "Everything in Apéro",
      "Your venue at the top of the results on Tchintchin",
      "Access to the site's calendar: your events are published there",
      "A blog article about your venue every month, written by us",
      "Your video shown on the Tchintchin home page once or twice a month",
    ],
  },
};

function Formules({ langue }: { langue: Langue }) {
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  return (
    <section id="formules" className="scroll-mt-20 bg-creme">
      <div className={`${conteneur} flex flex-col gap-10 py-20`}>
        <div className="flex flex-col gap-4">
          <h2 className="text-[28px] font-bold text-brun sm:text-[36px]">
            {t("Deux formules, sans astérisque", "Two plans, no asterisks")}
          </h2>
          <p className="max-w-[640px] text-[17px] text-texte-doux">
            {t(
              `Les ${OFFRE.moisOfferts} premiers mois sont offerts et sans engagement. Ensuite, un abonnement mois par mois, résiliable avec 2 mois de préavis, sans commission ni frais cachés au fond d'un tiroir.`,
              `The first ${OFFRE.moisOfferts} months are free with no commitment. After that, a month-by-month subscription you can stop with 2 months' notice, with no commission and no hidden fees tucked away in a drawer.`,
            )}
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FORMULES.map((f) => (
            <li
              key={f.id}
              className={`relative flex flex-col gap-5 rounded-[24px] bg-brun-nuit p-8 text-white ${
                f.recommande ? "shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)]" : ""
              }`}
            >
              {f.recommande && (
                <span className="absolute top-6 right-6 rounded-full bg-or px-3 py-1 text-[12px] font-semibold text-brun">
                  {t("Recommandé", "Recommended")}
                </span>
              )}
              <p className="font-logo text-[30px] leading-none uppercase">{f.nom}</p>
              <p>
                <span className="text-[48px] font-bold">{f.prixMensuelCHF} CHF</span>
                <span className="text-[18px] text-creme-texte"> / {t("mois", "month")}</span>
              </p>
              <p className="-mt-3 text-[14px] text-creme-texte">
                {t(
                  `Facturé chaque mois, après ${OFFRE.moisOfferts} mois offerts`,
                  `Billed monthly, after ${OFFRE.moisOfferts} free months`,
                )}
              </p>
              <ul className="flex flex-col gap-2 text-[15px] text-creme-texte">
                {INCLUS[f.id][langue].map((ligne) => (
                  <li key={ligne} className="flex gap-2">
                    <span aria-hidden className="text-or">✓</span>
                    <span>{ligne}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 text-[14px] text-texte-doux">
          <p className="font-semibold text-brun">{t("Conditions de l'abonnement", "Subscription terms")}</p>
          <ul className="flex max-w-[900px] list-disc flex-col gap-1 pl-5">
            {t(
              [
                `Offre de lancement : les ${OFFRE.moisOfferts} premiers mois sont offerts et sans engagement. Vous pouvez arrêter à tout moment pendant cette période, sans frais.`,
                `À la fin des ${OFFRE.moisOfferts} mois offerts, l'abonnement de la formule choisie est facturé mois par mois.`,
                "Engagement limité à 2 mois de préavis : pour arrêter, il suffit de nous prévenir 2 mois à l'avance.",
                "Nous vous prévenons avant la fin de la période offerte.",
                "Prix en francs suisses, par établissement. Aucune commission sur les événements que vous réalisez.",
                `Shooting photo en option, pour les deux formules : ${OFFRE.prixShootingCHF} CHF, réalisé par l'agence Akesso (${OFFRE.photosLieu} photos du lieu et ${OFFRE.photosPlats} photos de plats, photos uniquement). Sans shooting, votre fiche est créée avec les photos que vous nous envoyez.`,
                "La vidéo diffusée sur la page d'accueil (Grand Cru) est celle que vous nous fournissez.",
              ],
              [
                `Launch offer: the first ${OFFRE.moisOfferts} months are free with no commitment. You can stop at any time during this period, at no cost.`,
                `When the ${OFFRE.moisOfferts} free months end, the plan you chose is billed month by month.`,
                "Your only commitment is 2 months' notice: to stop, just let us know 2 months ahead.",
                "We'll let you know before the free period ends.",
                "Prices in Swiss francs, per venue. No commission on the events you host.",
                `Optional photo shoot, for both plans: CHF ${OFFRE.prixShootingCHF}, by the Akesso agency (${OFFRE.photosLieu} venue photos and ${OFFRE.photosPlats} dish photos, photos only). Without a shoot, your page is created with the photos you send us.`,
                "The video shown on the home page (Grand Cru) is the one you provide.",
              ],
            ).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="text-[13px]">{t("Conditions en vigueur au 16 décembre 2026.", "Terms in force as of 16 December 2026.")}</p>
        </div>
      </div>
    </section>
  );
}
