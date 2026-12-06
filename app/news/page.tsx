import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { NEWS_ARTICLES, formatNewsDate } from "@/lib/news";

export const metadata = pageMetadata(
  "Employment & Business News",
  "Read the latest UK employment and business news from UKJobAlert: minimum wage changes, unemployment figures, apprenticeships and the jobs behind the headlines.",
  "/news"
);

export default function NewsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#C8102E]">
        UKJobAlert News
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Employment &amp; Business News
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
        The latest UK employment and business news that matters to jobseekers:
        pay rates, unemployment figures, apprenticeships and the deals and
        decisions behind new jobs. Every story names its source and the date
        that source published it.
      </p>
      <div className="mt-10 grid gap-6">
        {NEWS_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-[#C8102E]">
              {formatNewsDate(article.date)} · Source: {article.sourceName}
            </p>
            <h2 className="mt-2 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
              <Link
                href={`/news/${article.slug}`}
                className="hover:text-[#C8102E] hover:underline"
              >
                {article.title}
              </Link>
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              {article.excerpt}
            </p>
            <Link
              href={`/news/${article.slug}`}
              className="mt-4 inline-block font-semibold text-[#C8102E] hover:underline"
            >
              Read the full story →
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-10 text-sm leading-relaxed text-slate-500">
        Looking for work? Browse the latest vacancies on our{" "}
        <Link href="/jobs" className="font-semibold text-[#C8102E] hover:underline">
          Jobs
        </Link>{" "}
        page.
      </p>
    </main>
  );
}
