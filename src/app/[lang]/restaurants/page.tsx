import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { BoutonCopier } from "@/components/Finitions";
import Image from "next/image";
import { FormulaireCandidature } from "@/components/FormulaireCandidature";
import { OFFRE } from "@/lib/offre";
import { VENUES } from "@/lib/venues";
import { getLangue } from "@/lib/langue";
import { alternates, tr, type Langue } from "@/lib/i18n";
import { EMAIL_CONTACT } from "@/lib/marque";
import { openGraph } from "@/lib/seo";

/** Places d'inscription gratuite restantes : 30 moins les restaurants et bars présents sur la page Lieux. */
const inscrits = VENUES.length;
const restantes = Math.max(0, OFFRE.placesGratuites - inscrits);

export async function generateMetadata(): Promise<Metadata> {
  const langue = await getLangue();
  return {
    title: tr(langue, "Espace restaurants : rejoindre la sélection", "For restaurants: join the selection"),
    description: tr(
      langue,
      "Recevez des demandes d'événements privés qualifiées à Genève. Abonnement mensuel, sans commission, shooting photo inclus.",
      "Get qualified private event requests in Geneva. Monthly subscription, no commission, photo shoot included.",
    ),
    alternates: alternates(langue, "/restaurants"),
    openGraph: openGraph(langue, "/restaurants"),
  };
}

const conteneur = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[120px]";

const AVANTAGES = {
  fr: [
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
  ],
  en: [
    {
      titre: "Photo shoot included",
      texte: "The Akesso agency photographs your venue set up for an event (1 hour, 5 photos delivered for your own marketing). Your page makes people hungry from the very first picture (we accept no liability).",
    },
    {
      titre: "Qualified requests",
      texte: "Occasion, date, number of guests, budget: every request arrives complete, straight to your inbox. You reply with your offer. No more “there'll be about thirty of us, how much?”.",
    },
    {
      titre: "Zero commission",
      texte: "One fixed monthly subscription. Whatever you charge your guests is yours to keep. Yes, down to the last centime.",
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
      q: "Que se passe-t-il après les mois offerts ?",
      r: "L'abonnement mensuel démarre ensuite. Nous vous prévenons avant la fin de la période offerte : pas de mauvaise surprise, ce n'est pas notre genre.",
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
      q: "What happens after the free months?",
      r: "The monthly subscription kicks in. We'll let you know before the free period ends: no nasty surprises, that's not our style.",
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
              {langue === "en" ? (
                <>
                  <strong className="text-white">Free sign-up for the first {OFFRE.placesGratuites} venues</strong>{" "}
                  (1-hour photo shoot included, usually CHF {OFFRE.prixInscriptionCHF}), plus {OFFRE.moisOfferts}{" "}
                  months of subscription free for venues that join in the launch month.
                </>
              ) : (
                <>
                  <strong className="text-white">
                    Inscription gratuite pour les {OFFRE.placesGratuites} premiers établissements
                  </strong>{" "}
                  (shooting photo d&apos;1 h compris, {OFFRE.prixInscriptionCHF} CHF habituellement), et{" "}
                  {OFFRE.moisOfferts} mois d&apos;abonnement offerts aux inscrits du mois de lancement.
                </>
              )}
            </p>
            <Compteur langue={langue} />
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

      <section className="bg-creme">
        <div className={`${conteneur} grid grid-cols-1 items-center gap-10 py-20 lg:grid-cols-2`}>
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] font-bold text-brun sm:text-[36px]">{t("Un tarif simple, sans astérisque", "Simple pricing, no asterisks")}</h2>
            <p className="max-w-[520px] text-[17px] text-texte-doux">
              {t(
                "Pas de commission sur vos événements, pas de frais cachés au fond d'un tiroir. Un abonnement mensuel qui comprend votre fiche, le shooting Akesso et toutes les demandes reçues.",
                "No commission on your events, no hidden fees tucked away in a drawer. One monthly subscription covering your venue page, the Akesso photo shoot and every request you receive.",
              )}
            </p>
          </div>
          <div className="flex flex-col gap-5 rounded-[24px] bg-brun-nuit p-8 text-white">
            <p className="text-[13px] font-semibold text-or">{t("Abonnement partenaire", "Partner subscription")}</p>
            <p>
              {/* Prix masqué pour l'instant (Alexandre, 9 déc. 2026) : faux chiffre flouté, le vrai n'est pas dans le HTML. */}
              <span className="sr-only">{t("Prix communiqué prochainement", "Price coming soon")}</span>
              <span aria-hidden className="select-none text-[48px] font-bold blur-[10px]">
                000 CHF
              </span>
              <span className="text-[18px] text-creme-texte"> / {t("mois", "month")}</span>
            </p>
            <ul className="flex flex-col gap-2 text-[15px] text-creme-texte">
              <li>✓ {t("Fiche lieu avec photos Akesso", "Venue page with Akesso photos")}</li>
              <li>✓ {t("Demandes qualifiées illimitées", "Unlimited qualified requests")}</li>
              <li>✓ {t("Statistiques : vues, demandes, événements", "Stats: views, requests, events")}</li>
              <li>✓ {t("0 % de commission", "0% commission")}</li>
            </ul>
            <p className="rounded-xl bg-or/20 px-4 py-3 text-[14px] text-white">
              {langue === "en" ? (
                <>
                  <strong className="text-or">Launch:</strong> free sign-up for the first {OFFRE.placesGratuites}{" "}
                  venues ({restantes} places left), then {OFFRE.moisOfferts} months free.
                </>
              ) : (
                <>
                  <strong className="text-or">Lancement :</strong> inscription gratuite pour les{" "}
                  {OFFRE.placesGratuites} premiers établissements ({restantes} places restantes), puis{" "}
                  {OFFRE.moisOfferts} mois offerts.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      <section id="rejoindre" className="scroll-mt-20 bg-brun-nuit">
        <div className={`${conteneur} grid grid-cols-1 gap-10 py-20 lg:grid-cols-[1fr_1.4fr]`}>
          <div className="flex flex-col gap-4">
            <h2 className="text-[30px] font-bold text-white sm:text-[40px]">{t("Rejoindre la sélection", "Join the selection")}</h2>
            <p className="max-w-[460px] text-[17px] text-creme-texte">
              {t(
                "Laissez-nous vos coordonnées : nous vous rappelons pour présenter la plateforme et planifier le shooting. Promis, on ne vous vendra pas de cuisine équipée.",
                "Leave us your details: we'll call you back to present the platform and plan the photo shoot. And no, we won't try to sell you a fitted kitchen.",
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

function Compteur({ langue }: { langue: Langue }) {
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const pris = OFFRE.placesGratuites - restantes;
  return (
    <div className="flex w-full max-w-[240px] shrink-0 flex-col gap-2 rounded-2xl bg-brun-nuit/70 px-5 py-4 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.8)]">
      <p className="flex items-baseline gap-1.5 text-white">
        <span className="font-logo text-[44px] leading-none text-jaune">{restantes}</span>
        <span className="text-[15px]">{t(`places gratuites restantes sur ${OFFRE.placesGratuites}`, `free places left out of ${OFFRE.placesGratuites}`)}</span>
      </p>
      <div
        className="h-2 overflow-hidden rounded-full bg-brun/15"
        role="progressbar"
        aria-label={t("Places gratuites déjà prises", "Free places already taken")}
        aria-valuemin={0}
        aria-valuemax={OFFRE.placesGratuites}
        aria-valuenow={pris}
      >
        <div className="h-full rounded-full bg-or" style={{ width: `${(pris / OFFRE.placesGratuites) * 100}%` }} />
      </div>
      <p className="text-[12px] text-creme-texte">{t(`${pris} restaurants et bars déjà inscrits`, `${pris} restaurants and bars already signed up`)}</p>
    </div>
  );
}
