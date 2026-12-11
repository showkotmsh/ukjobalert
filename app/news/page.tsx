import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { NEWS_ARTICLES, formatNewsDate, type NewsArticle } from "@/lib/news";

export const metadata = pageMetadata(
  "Employment & Business News",
  "Read the latest UK employment and business news from UKJobAlert: minimum wage changes, unemployment figures, apprenticeships and the jobs behind the headlines.",
  "/news"
);

function CategoryBadge({ article }: { article: NewsArticle }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#C8102E] px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
      {article.category}
    </span>
  );
}

function ArticleCard({ article }: { article: NewsArticle }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/news/${article.slug}`} className="relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.image.replace("w=1260&h=750", "w=800&h=476")} decoding="async"
          alt={article.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4">
          <CategoryBadge article={article} />
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {formatNewsDate(article.date)} · Source: {article.sourceName}
        </p>
        <h2 className="mt-2 text-lg font-bold leading-snug text-[#082e61]">
          <Link href={`/news/${article.slug}`} className="transition hover:text-[#C8102E]">
            {article.title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <Link
          href={`/news/${article.slug}`}
          className="mt-4 inline-flex items-center gap-1 pt-1 text-sm font-semibold text-[#C8102E] transition group-hover:gap-2"
        >
          Read the full story <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function NewsPage() {
  const [featured, ...rest] = NEWS_ARTICLES;
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#C8102E]">
        UKJobAlert News
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#082e61] sm:text-4xl">
        Employment &amp; Business News
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
        The latest UK employment and business news that matters to jobseekers:
        pay rates, unemployment figures, apprenticeships and the deals and
        decisions behind new jobs. Every story names its source and the date
        that source published it.
      </p>

      {featured ? (
        <article className="group mt-10 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-xl md:grid-cols-2">
          <Link href={`/news/${featured.slug}`} className="relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featured.image.replace("w=1260&h=750", "w=1000&h=595")} fetchPriority="high" decoding="async"
              alt={featured.imageAlt}
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 md:h-full md:min-h-[22rem]"
            />
            <span className="absolute left-5 top-5">
              <CategoryBadge article={featured} />
            </span>
          </Link>
          <div className="flex flex-col p-6 sm:p-8 lg:p-10">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              {formatNewsDate(featured.date)} · Source: {featured.sourceName}
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-[#082e61] sm:text-3xl">
              <Link href={`/news/${featured.slug}`} className="transition hover:text-[#C8102E]">
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">{featured.excerpt}</p>
            <Link
              href={`/news/${featured.slug}`}
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#C8102E] transition group-hover:gap-2 md:mt-auto md:pt-6"
            >
              Read the full story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ) : null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>

      <p className="mt-12 text-slate-600">
        Looking for work? Browse the latest vacancies on our{" "}
        <Link href="/jobs" className="font-medium text-[#082e61] underline">
          Jobs
        </Link>{" "}
        page.
      </p>
    </main>
  );
}
