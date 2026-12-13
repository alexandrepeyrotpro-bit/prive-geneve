import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, dateLongue, EVENEMENTS, getArticle, localiserArticle, localiserEvenement } from "@/lib/blog";
import { MARQUE } from "@/lib/marque";
import { getLangue } from "@/lib/langue";
import { alternates, lien, tr } from "@/lib/i18n";
import { getVenue } from "@/lib/venues";
import { EtiquetteNouveau } from "@/components/Nouveau";
import { BarreLecture, BoutonCopier, BoutonImprimer } from "@/components/Finitions";
import { articleBlog, evenements, faq, filAriane, JsonLd, openGraph } from "@/lib/seo";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const langue = await getLangue();
  const brut = getArticle(slug);
  if (!brut) return {};
  const article = localiserArticle(brut, langue);
  return {
    title: article.titre,
    description: article.resume,
    alternates: alternates(langue, `/blog/${article.slug}`),
    openGraph: openGraph(langue, `/blog/${article.slug}`, {
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.miseAJour ?? article.date,
      images: [{ url: article.couverture.src, alt: article.couverture.alt }],
    }),
  };
}

export default async function PageArticle({
  params,
}: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  const langue = await getLangue();
  const t = <T,>(fr: T, en: T) => tr(langue, fr, en);
  const brut = getArticle(slug);
  if (!brut) notFound();
  const article = localiserArticle(brut, langue);
  const venue = getVenue(article.lieu);
  const autres = ARTICLES.filter((a) => a.slug !== article.slug)
    .slice(0, 3)
    .map((a) => localiserArticle(a, langue));

  return (
    <article id="article" className="bg-creme">
      <BarreLecture cible="#article" />
      <JsonLd
        data={[
          articleBlog(langue, article),
          filAriane(langue, [
            [MARQUE, "/"],
            ["Blog", "/blog"],
            [article.titre, `/blog/${article.slug}`],
          ]),
          ...(article.faq?.length ? [faq(article.faq)] : []),
          ...EVENEMENTS.filter((e) => e.article === article.slug).flatMap((e) =>
            evenements(langue, localiserEvenement(e, langue), venue?.nom ?? article.nomLieu ?? MARQUE),
          ),
        ]}
      />
      <div className="mx-auto flex w-full max-w-[880px] flex-col gap-8 px-4 py-12 sm:px-8 lg:py-16">
        <nav className="text-[14px] text-texte-doux">
          <Link href={lien(langue, "/blog")} className="hover:text-brun">
            Blog
          </Link>{" "}
          / <span className="text-brun">{venue?.nom ?? article.nomLieu}</span>
        </nav>

        <header className="flex flex-col gap-4">
          <span className="flex items-center gap-2 text-[14px] text-etiquette">
            <EtiquetteNouveau date={article.date} />
            {venue?.nom ?? article.nomLieu} · <time dateTime={article.date}>{dateLongue(article.date, false, langue)}</time>
            {article.miseAJour && article.miseAJour !== article.date ? (
              <>
                {" "}
                · {t("mis à jour le", "updated")}{" "}
                <time dateTime={article.miseAJour}>{dateLongue(article.miseAJour, false, langue)}</time>
              </>
            ) : null}
          </span>
          <h1 className="text-[28px] font-bold leading-tight text-brun sm:text-[48px]">{article.titre}</h1>
          <p className="text-[16px] text-texte-doux sm:text-[19px]">{article.resume}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-semibold text-texte-doux">
            <BoutonCopier libelle={t("Copier le lien", "Copy link")} libelleCopie={t("Lien copié !", "Link copied!")} className="hover:text-brun" />
            <BoutonImprimer libelle={t("Imprimer", "Print")} className="hover:text-brun" />
          </div>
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

        <div className="flex flex-col gap-5 text-[16px] leading-relaxed text-brun sm:text-[17px] [&_h2]:mt-4 [&_h2]:text-[22px] sm:[&_h2]:text-[28px] [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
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

        {article.faq && article.faq.length > 0 && (
          <section className="flex flex-col gap-5">
            <h2 className="text-[22px] text-brun sm:text-[28px]">{t("Questions fréquentes", "FAQ")}</h2>
            <dl className="flex flex-col gap-5">
              {article.faq.map((f) => (
                <div key={f.q} className="flex flex-col gap-1">
                  <dt className="text-[17px] font-semibold text-brun">{f.q}</dt>
                  <dd className="text-[16px] text-texte-doux">{f.r}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {!venue && article.nomLieu === MARQUE && (
          <div className="flex flex-col gap-4 rounded-2xl bg-creme p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[16px] text-brun">
              {t("Envie de privatiser un lieu pour votre événement ?", "Fancy booking a venue for your event?")}
            </p>
            <Link
              href={lien(langue, article.occasion ? `/occasions/${article.occasion}#formulaire` : `/demande?source=blog-${article.slug}`)}
              className="w-fit rounded-[24px] bg-brun px-5 py-3 text-[14px] font-semibold text-creme bouton-pop"
            >
              {t("Décrire ma fête", "Describe my party")}
            </Link>
          </div>
        )}

        {venue && (
          <div className="flex flex-col gap-4 rounded-2xl bg-creme p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[16px] text-brun">
              {langue === "en" ? (
                <>
                  Fancy booking <strong>{venue.nom}</strong> for your event?
                </>
              ) : (
                <>
                  Envie de privatiser <strong>{venue.nom}</strong> pour votre événement ?
                </>
              )}
            </p>
            <div className="flex gap-3">
              <Link
                href={lien(langue, `/lieux/${venue.slug}`)}
                className="rounded-[24px] bg-creme px-5 py-3 text-[14px] font-semibold text-brun bouton-pop"
              >
                {t("Voir la fiche", "See the venue")}
              </Link>
              <Link
                href={lien(langue, `/demande?lieu=${venue.slug}&source=blog-${article.slug}`)}
                className="rounded-[24px] bg-brun px-5 py-3 text-[14px] font-semibold text-creme bouton-pop"
              >
                {t("Demander un devis", "Get a quote")}
              </Link>
            </div>
          </div>
        )}

        {autres.length > 0 && (
          <aside className="fondu-separateur flex flex-col gap-4 pt-8">
            <h2 className="text-[26px] text-brun">{t("À lire aussi", "Read next")}</h2>
            <ul className="flex flex-col gap-3">
              {autres.map((a) => (
                <li key={a.slug}>
                  <Link href={lien(langue, `/blog/${a.slug}`)} className="text-[17px] font-semibold text-brun hover:text-or">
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
