import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, dateLongue, getArticle } from "@/lib/blog";
import { getVenue } from "@/lib/venues";
import { EtiquetteNouveau } from "@/components/Nouveau";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.titre,
    description: article.resume,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      publishedTime: article.date,
      images: [article.couverture.src],
    },
  };
}

export default async function PageArticle({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const venue = getVenue(article.lieu);
  const autres = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="bg-white">
      <div className="mx-auto flex w-full max-w-[880px] flex-col gap-8 px-4 py-12 sm:px-8 lg:py-16">
        <nav className="text-[14px] text-texte-doux">
          <Link href="/blog" className="hover:text-brun">
            Blog
          </Link>{" "}
          / <span className="text-brun">{venue?.nom ?? article.nomLieu}</span>
        </nav>

        <header className="flex flex-col gap-4">
          <span className="flex items-center gap-2 text-[14px] text-etiquette">
            <EtiquetteNouveau date={article.date} />
            {venue?.nom ?? article.nomLieu} · <time dateTime={article.date}>{dateLongue(article.date)}</time>
          </span>
          <h1 className="text-[36px] font-bold text-brun sm:text-[48px]">{article.titre}</h1>
          <p className="text-[19px] text-texte-doux">{article.resume}</p>
        </header>

        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-sable">
          <Image
            src={article.couverture.src}
            alt={article.couverture.alt}
            fill
            priority
            sizes="(min-width: 880px) 820px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-brun [&_h2]:mt-4 [&_h2]:text-[28px] [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
          {article.contenu}
        </div>

        {article.visuels && article.visuels.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {article.visuels.map((v) => (
              <Image
                key={v.src}
                src={v.src}
                alt={v.alt}
                width={1080}
                height={1350}
                sizes="(min-width: 880px) 270px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full rounded-2xl"
              />
            ))}
          </div>
        )}

        {venue && (
          <div className="flex flex-col gap-4 rounded-2xl bg-creme p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[16px] text-brun">
              Envie de privatiser <strong>{venue.nom}</strong> pour votre événement ?
            </p>
            <div className="flex gap-3">
              <Link
                href={`/lieux/${venue.slug}`}
                className="rounded-[24px] bg-white px-5 py-3 text-[14px] font-semibold text-brun bouton-pop"
              >
                Voir la fiche
              </Link>
              <Link
                href={`/demande?lieu=${venue.slug}&source=blog-${article.slug}`}
                className="rounded-[24px] bg-brun px-5 py-3 text-[14px] font-semibold text-white bouton-pop"
              >
                Demander un devis
              </Link>
            </div>
          </div>
        )}

        {autres.length > 0 && (
          <aside className="flex flex-col gap-4 border-t-2 border-brun pt-8">
            <h2 className="text-[26px] text-brun">À lire aussi</h2>
            <ul className="flex flex-col gap-3">
              {autres.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`} className="text-[17px] font-semibold text-brun hover:text-or">
                    {a.titre}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </article>
  );
}
