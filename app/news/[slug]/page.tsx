import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Script from "next/script";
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
  const otherArticles = NEWS_ARTICLES.filter((item) => item.slug !== article.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date + "T00:00:00Z",
    mainEntityOfPage: `${SITE_URL}/news/${article.slug}`,
    author: {
      "@type": "Organization",
      name: "UKJobAlert",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "UKJobAlert",
      url: SITE_URL,
    },
  };
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <Script
        id="news-article-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href="/news" className="font-semibold text-[#C8102E] hover:underline">
        ← All news
      </Link>
      <p className="mt-6 text-sm font-medium text-[#C8102E]">
        {formatNewsDate(article.date)} · Source: {article.sourceName}
      </p>
      <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600">{article.excerpt}</p>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700">
        {article.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <aside className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="font-bold text-slate-900">Source</h2>
        <p className="mt-2 leading-relaxed text-slate-600">
          This article is based on reporting by {article.sourceName},
          published on {article.sourceDate}. Read the original here:{" "}
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#C8102E] hover:underline"
          >
            {article.sourceName} — {article.title}
          </a>
        </p>
      </aside>
      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">More news</h2>
        <ul className="mt-4 space-y-3">
          {otherArticles.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/news/${item.slug}`}
                className="font-semibold text-[#C8102E] hover:underline"
              >
                {item.title}
              </Link>
              <p className="text-sm text-slate-500">{formatNewsDate(item.date)}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
