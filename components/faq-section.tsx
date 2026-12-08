import Link from "next/link";

export type FaqItem = {
  question: string;
  answer: string;
  source?: { label: string; url: string };
};

// Shared FAQ section with FAQPage JSON-LD, following the pattern used by
// the /faq page. Rendered with native <details> elements, so it works as
// a server component with no client JavaScript.
export default function FaqSection({
  faqs,
  heading = "Frequently asked questions",
  cta = { label: "Set up a free job alert", href: "/account/alerts" },
}: {
  faqs: FaqItem[];
  heading?: string;
  cta?: { label: string; href: string };
}) {
  if (faqs.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="mt-12 rounded-[20px] border border-[#dfe3e8] bg-white px-6 py-8 shadow-[0_2px_10px_rgba(16,24,40,0.04)] sm:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--uk-red)]">
        Good to know
      </p>
      <h2
        id="faq-section-heading"
        className="mt-2 text-[26px] font-bold leading-tight tracking-[-0.5px] text-[#07182d]"
      >
        {heading}
      </h2>
      <div className="mt-6 space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="rounded-xl border border-[#dfe3e8] bg-[#f8fafc] px-5 py-4"
          >
            <summary className="cursor-pointer text-[15px] font-semibold text-[#07182d]">
              {faq.question}
            </summary>
            <p className="mt-2 text-[15px] leading-relaxed text-[#5b6b7c]">
              {faq.answer}
            </p>
            {faq.source ? (
              <p className="mt-2 text-sm leading-relaxed text-[#5b6b7c]">
                Source:{" "}
                <a
                  className="font-medium text-teal-700 underline"
                  href={faq.source.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {faq.source.label}
                </a>
              </p>
            ) : null}
          </details>
        ))}
      </div>
      <div className="mt-6">
        <Link
          href={cta.href}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--uk-red)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
        >
          {cta.label}
        </Link>
      </div>
    </section>
  );
}
