import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import FaqSection, { type FaqItem } from "@/components/faq-section";

export const metadata = pageMetadata(
  "Post a Job Free UK | UKJobAlert",
  "Post a job free in the UK on UKJobAlert. No listing fee and no card required - verify your company on Companies House and your vacancy stays live for 30 days.",
  "/employers/post-a-job-free",
);

const STEPS = [
  {
    title: "Verify your company",
    text: "Create a free employer account and give your company name and Companies House number. We check the company on Companies House - only companies listed as \u201cactive\u201d can post.",
  },
  {
    title: "Add the role",
    text: "Fill in the vacancy: title, description, pay, location, job type and closing date.",
  },
  {
    title: "Publish your vacancy",
    text: "Submit your vacancy. It appears on the public jobs pages once it is published, and you can track it from your employer dashboard.",
  },
  {
    title: "Stay live for 30 days",
    text: "Your listing stays live until the closing date you set - or 30 days after posting if you do not set one. You can edit it or close it early from your employer dashboard.",
  },
];

const EMPLOYER_FAQS: FaqItem[] = [
  {
    question: "Is it really free to post a job?",
    answer:
      "Yes. Posting a vacancy on UKJobAlert is free for verified UK employers. There is no listing fee and you are not asked for a card. You only need a free employer account and a company that passes the Companies House check.",
  },
  {
    question: "How many jobs can I post for free?",
    answer:
      "UKJobAlert does not set a limit on the number of free listings for a verified employer. Each vacancy is a separate listing, and each one appears on the public jobs pages once it is published.",
  },
  {
    question: "How long does a listing stay live?",
    answer:
      "A listing stays live until the closing date you set when you post it - or 30 days after posting if you do not set one. You can also close a listing early from your employer dashboard.",
  },
  {
    question: "How does Companies House verification work?",
    answer:
      "When you create an employer account, give your company name and Companies House number. We look the company up on Companies House and check that it is listed as \u201cactive\u201d. Only active companies can post, and the official company name from Companies House is used on your profile.",
  },
  {
    question: "Will my job appear on Google Jobs?",
    answer:
      "Each published vacancy gets its own public page on ukjobalert.com with JobPosting structured data, which is the format Google uses for Google Jobs - so your listing is eligible to appear there. Google decides which listings it shows, so appearance is not guaranteed.",
  },
];

export default function PostAJobFreePage() {
  return (
    <main className="min-h-screen bg-[#f7f8fa] text-[#07182d]">
      <section className="border-b border-[#e6e9ec] bg-white">
        <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--uk-red)]">
            For employers
          </p>
          <h1 className="mt-3 max-w-[720px] text-[38px] font-bold leading-[1.05] tracking-[-1.2px] text-[#07182d] sm:text-[48px]">
            Post a job free in the UK
          </h1>
          <p className="mt-4 max-w-[720px] text-[17px] leading-relaxed text-[#5b6b7c]">
            UKJobAlert lets verified UK employers post vacancies free - no
            listing fee, no card required. Verify your company on Companies
            House, add the role, and your vacancy goes live to jobseekers
            across the UK.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/post-job"
              className="inline-flex items-center justify-center rounded-full bg-[var(--uk-red)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
            >
              Post a job free
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-[#d4d9de] bg-white px-6 py-3 text-sm font-semibold text-[#07182d] transition hover:border-[#b8c0c8]"
            >
              How it works
            </Link>
          </div>
          <p className="mt-6 text-sm text-[#5b6b7c]">
            Free terms checked 8 December 2026.
          </p>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-[960px] px-4 py-12 sm:px-6">
        <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--uk-red)]">
          How it works
        </p>
        <h2 className="mt-2 text-[28px] font-bold leading-tight tracking-[-0.8px] text-[#07182d]">
          From vacancy to live listing in four steps
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-[#dfe3e8] bg-white p-6 shadow-[0_2px_10px_rgba(16,24,40,0.04)]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--uk-red)] text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-[18px] font-bold text-[#07182d]">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5b6b7c]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-[960px] px-4 pb-12 sm:px-6">
        <FaqSection
          faqs={EMPLOYER_FAQS}
          heading="Frequently asked questions about posting a job free"
          cta={{ label: "Post a job free", href: "/post-job" }}
        />
      </section>

      <section className="border-t border-[#e6e9ec] bg-white">
        <div className="mx-auto max-w-[960px] px-4 py-12 text-center sm:px-6">
          <h2 className="text-[24px] font-bold tracking-[-0.5px] text-[#07182d]">
            Ready to post your vacancy?
          </h2>
          <p className="mx-auto mt-2 max-w-[560px] text-[15px] leading-relaxed text-[#5b6b7c]">
            It is free for verified UK employers, and your listing stays
            live for 30 days.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/post-job"
              className="inline-flex items-center justify-center rounded-full bg-[var(--uk-red)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
            >
              Post a job free
            </Link>
            <Link
              href="/employers"
              className="inline-flex items-center justify-center rounded-full border border-[#d4d9de] bg-white px-6 py-3 text-sm font-semibold text-[#07182d] transition hover:border-[#b8c0c8]"
            >
              Back to Employers
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
