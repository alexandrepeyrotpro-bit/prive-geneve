import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { StatistiquesVercel } from "@/components/StatistiquesVercel";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Apparitions } from "@/components/Apparitions";
import { Finitions } from "@/components/Finitions";
import { SuiviSources } from "@/components/Suivi";
import { SCRIPT_THEME } from "@/components/ChoixTheme";
import "./globals.css";
import { getLangue } from "@/lib/langue";
import { LANGUES, tr } from "@/lib/i18n";
import { MARQUE } from "@/lib/marque";
import { SITE_URL } from "@/lib/site";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

/** Police du logo et des titres (piste 2 « Tchin ! Tchin ! », validée le 7 déc. 2026). */
const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const DESCRIPTION = {
  fr: "Repas et sorties d'entreprise, anniversaires, EVJF/EVG : décrivez votre événement et recevez des offres de lieux genevois.",
  en: "Team dinners, birthdays, hen and stag parties: tell us about your private event and get offers from restaurants and bars in Geneva.",
};

export function generateStaticParams() {
  return LANGUES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const langue = await getLangue();
  const description = DESCRIPTION[langue];
  return {
    metadataBase: new URL(SITE_URL),
    // Les adresses vercel.app pointent vers tchintchin.ch comme page de référence.
    alternates: { canonical: "./" },
    openGraph: {
      type: "website",
      locale: tr(langue, "fr_CH", "en_GB"),
      siteName: MARQUE,
      url: "./",
      description,
      images: [{ url: "/video/banniere-large-poster.jpg", width: 1280, height: 720 }],
    },
    twitter: { card: "summary_large_image" },
    title: {
      default: tr(
        langue,
        `${MARQUE} | Restos, bars et salons privés à Genève`,
        `${MARQUE} | Restaurants, bars and private rooms in Geneva`,
      ),
      template: `%s | ${MARQUE}`,
    },
    description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const langue = await getLangue();
  return (
    <html lang={tr(langue, "fr-CH", "en")} className={`${dmSans.variable} ${anton.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Mode clair choisi lors d'une visite précédente : appliqué avant l'affichage. */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_THEME }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        {/* Lien d'évitement : au clavier, la touche Tab le fait apparaître en premier. */}
        <a
          href="#contenu"
          className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-[24px] bg-creme px-5 py-3 text-[14px] font-semibold text-brun bouton-pop focus:translate-y-0"
        >
          {tr(langue, "Aller au contenu", "Skip to content")}
        </a>
        <Header />
        <main id="contenu" tabIndex={-1} className="flex-1 scroll-mt-24 outline-none">
          {children}
        </main>
        <Footer />
        <Apparitions />
        <Finitions langue={langue} />
        <SuiviSources />
        <StatistiquesVercel />
      </body>
    </html>
  );
}
