import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articlesTries, dateLongue } from "@/lib/blog";
import { getVenue } from "@/lib/venues";
import { EtiquetteNouveau } from "@/components/Nouveau";
import { getLangue } from "@/lib/langue";
import { alternates, lien, tr } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const langue = await getLangue();
  return {
    title: tr(langue, "Le blog : les nouvelles des restos et bars de Genève", "The blog: news from Geneva's restaurants and bars"),
    description: tr(
      langue,
      "Ouvertures, nouvelles cartes, soirées de fête : les nouvelles des restaurants et bars de notre sélection à Genève.",
      "Openings, new menus, party nights: news from the restaurants and bars in our Geneva selection.",
    ),
    alternates: alternates(langue, "/blog"),
  };
}

export default async function PageBlog() {
  const langue = await getLangue();
  const articles = articlesTries(langue);
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-16 sm:px-8 lg:px-[120px] lg:py-20">
        <h1 className="text-[36px] font-bold text-brun sm:text-[44px]">{tr(langue, "Le blog", "The blog")}</h1>
        <p className="max-w-[800px] text-[17px] text-texte-doux">
          {tr(
            langue,
            "Ça bouge dans nos adresses : nouvelles cartes, ouvertures surprises et soirées à ne pas rater. On vous raconte tout, verre à la main.",
            "Things are happening at our venues: new menus, surprise openings and nights you won't want to miss. We'll tell you all about it, glass in hand.",
          )}
        </p>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={lien(langue, `/blog/${a.slug}`)} className="group flex flex-col gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sable">
                  <Image
                    src={a.couverture.src}
                    alt={a.couverture.alt}
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="flex items-center gap-2 text-[13px] text-etiquette">
                  <EtiquetteNouveau date={a.date} />
                  {getVenue(a.lieu)?.nom ?? a.nomLieu} · {dateLongue(a.date, false, langue)}
                </span>
                <span className="text-[22px] font-bold leading-tight text-brun group-hover:text-or">
                  {a.titre}
                </span>
                <span className="text-[15px] text-texte-doux">{a.resume}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
