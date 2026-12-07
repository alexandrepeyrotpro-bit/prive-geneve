import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
import { MARQUE } from "@/lib/marque";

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
    <html lang="fr-CH" className={`${dmSans.variable} ${anton.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
