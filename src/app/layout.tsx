import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
import { MARQUE } from "@/lib/marque";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${MARQUE} | Privatisez les plus belles adresses de Genève`,
    template: `%s | ${MARQUE}`,
  },
  description:
    "Anniversaires, bar-mitzvahs, baptêmes, fiançailles, repas d'entreprise, EVJF/EVG : décrivez votre fête et recevez des offres de lieux genevois sous 48 h.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr-CH" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
