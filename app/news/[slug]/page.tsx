import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Script from "next/script";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { NEWS_ARTICLES, getNewsArticle, formatNewsDate } from "@/lib/news";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  if (!article) return {};
  return pageMetadata(article.title, article.excerpt, `/news/${article.slug}`);
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsArticle(slug);
  if (!article) notFound();
  const otherArticles = NEWS_ARTICLES.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: "UKJobAlert" },
    publisher: { "@type": "Organization", name: "UKJobAlert", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/news/${article.slug}`,
    isBasedOn: article.sourceUrl,
  };
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Script
        id="news-article-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-3xl">
        <Link
          href="/news"
          className="group inline-flex items-center gap-3 text-[15px] font-semibold text-[#082e61] no-underline [transition:color_.55s_ease] hover:text-[#C8102E]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[13px] border [border-color:rgba(8,46,97,0.18)] bg-[rgba(8,46,97,0.08)] text-[#082e61] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-1px_0_rgba(8,46,97,0.06),0_6px_18px_rgba(8,46,97,0.14)] [transition:background-color_.55s_ease,border-color_.55s_ease,color_.55s_ease,transform_.45s_ease] group-hover:[transform:translateX(-3px)] group-hover:[border-color:#C8102E] group-hover:bg-[#C8102E] group-hover:text-white"
            style={{
              WebkitBackdropFilter: "blur(12px) saturate(170%)",
              backdropFilter: "blur(12px) saturate(170%)",
            }}
          >
            <ArrowLeft size={20} strokeWidth={2.2} />
          </span>
          Back to all news
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-[#C8102E] px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            {article.category}
          </span>
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
            {formatNewsDate(article.date)} · Source: {article.sourceName}
          </p>
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#082e61] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
          {article.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-600 sm:text-xl sm:leading-relaxed">
          {article.excerpt}
        </p>
        <figure className="mt-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.image.replace("w=1260&h=750", "w=1200&h=714")} fetchPriority="high" decoding="async"
            alt={article.imageAlt}
            className="aspect-[16/9] w-full rounded-3xl object-cover shadow-sm"
          />
          <figcaption className="mt-2 text-right text-xs text-slate-500">
            Photo: {article.imageCredit}
          </figcaption>
        </figure>
        <div className="mt-8 space-y-5 text-[1.05rem] leading-8 text-slate-700">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="mt-12 rounded-2xl border border-slate-200 border-l-4 border-l-[#C8102E] bg-slate-50 p-5 sm:p-6">
          <h2 className="text-base font-bold text-[#082e61]">Source and reference</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            This story is based on reporting by {article.sourceName},
            originally published on {article.sourceDate}.
          </p>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#C8102E] underline-offset-2 transition hover:gap-2 hover:underline"
          >
            Read the original source <span aria-hidden="true">→</span>
          </a>
        </aside>
        <p className="mt-10 text-slate-600">
          Looking for work? Browse the latest vacancies on our{" "}
          <Link href="/jobs" className="font-medium text-[#082e61] underline">
            Jobs
          </Link>{" "}
          page.
        </p>
      </article>
      {otherArticles.length > 0 ? (
        <section className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold tracking-tight text-[#082e61]">More news</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherArticles.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link
                  href={`/news/${item.slug}`}
                  className="relative block overflow-hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-[#C8102E] px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
                    {item.category}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {formatNewsDate(item.date)} · Source: {item.sourceName}
                  </p>
                  <h3 className="mt-2 font-bold leading-snug text-[#082e61]">
                    <Link href={`/news/${item.slug}`} className="transition hover:text-[#C8102E]">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {item.excerpt}
                  </p>
                  <Link
                    href={`/news/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#C8102E] transition group-hover:gap-2"
                  >
                    Read the full story <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
