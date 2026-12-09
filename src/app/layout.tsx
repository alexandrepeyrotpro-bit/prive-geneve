import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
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

const DESCRIPTION =
  "Repas et sorties d'entreprise, anniversaires, EVJF/EVG : décrivez votre événement et recevez des offres de lieux genevois sous 48 h.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Les adresses vercel.app pointent vers tchintchin.ch comme page de référence.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "fr_CH",
    siteName: MARQUE,
    url: "./",
    description: DESCRIPTION,
    images: [{ url: "/video/banniere-large-poster.jpg", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image" },
  title: {
    default: `${MARQUE} | Privatisez votre restaurant et bar à Genève`,
    template: `%s | ${MARQUE}`,
  },
  description: DESCRIPTION,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr-CH" className={`${dmSans.variable} ${anton.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
