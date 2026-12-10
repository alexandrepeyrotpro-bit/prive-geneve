import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { BaliseGoogleAds } from "@/components/GoogleAds";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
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
  en: "Team dinners, birthdays, hen and stag parties: tell us about your event and get offers from Geneva venues.",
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
        `${MARQUE} | Privatisez votre restaurant et bar à Genève`,
        `${MARQUE} | Book a restaurant or bar for your private event in Geneva`,
      ),
      template: `%s | ${MARQUE}`,
    },
    description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const langue = await getLangue();
  return (
    <html lang={tr(langue, "fr-CH", "en")} className={`${dmSans.variable} ${anton.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <BaliseGoogleAds />
      </body>
    </html>
  );
}
