import type { Metadata } from "next";
import { Inter, Italiana } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
import { MARQUE } from "@/lib/marque";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/** Police du logo (proposition 4 validée par Alexandre le 4 déc. 2026). */
const italiana = Italiana({
  variable: "--font-italiana",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${MARQUE} | Privatisez votre restaurant à Genève`,
    template: `%s | ${MARQUE}`,
  },
  description:
    "Anniversaires, bar-mitzvahs, baptêmes, fiançailles, repas d'entreprise, EVJF/EVG : décrivez votre fête et recevez des offres de lieux genevois sous 48 h.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr-CH" className={`${inter.variable} ${italiana.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
