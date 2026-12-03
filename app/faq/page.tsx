"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Home,
  Search,
} from "lucide-react";
import styles from "./faq.module.css";

const faqs = [
  {
    question: "Is UKJobAlert free for job seekers?",
    answer:
      "Yes. You can browse UK vacancies and use the job search free — job seekers don't need employer verification.",
  },
  {
    question: "Who can post jobs on UKJobAlert?",
    answer:
      "Only verified employers can post. They have to pass our company check first.",
  },
  {
    question: "How does employer verification work?",
    answer:
      "Employers give us their registered UK company details. We check them against Companies House, and the company has to be active.",
  },
  {
    question: "Can an unverified employer publish a job?",
    answer:
      "No. They can't post until the check is done.",
  },
  {
    question: "How do I apply for a job?",
    answer:
      "Open the vacancy and hit Apply. You'll go to the employer's own application link, or the way they asked for applications.",
  },
  {
    question: "Can I view my job applications?",
    answer:
      "Yes. Sign in and open your account to see the applications tracked through UKJobAlert.",
  },
  {
    question: "How can employers manage their vacancies?",
    answer:
      "Verified employers use the Employer Dashboard and Manage Jobs to look after their vacancies.",
  },
  {
    question: "How can I find jobs in a specific UK location?",
    answer:
      "Type a job title or keyword plus a UK place in the search. Or browse the Jobs page.",
  },
  {
    question: "Why does UKJobAlert verify employers?",
    answer:
      "So only checked employers can post. It helps keep the site trustworthy.",
  },
  {
    question: "What should I do if a vacancy looks suspicious?",
    answer:
      "Don't send money, passwords, login codes or other sensitive details. Stop, and tell us through the Contact page with the vacancy details.",
  },
  {
    question: "How can I contact UKJobAlert?",
    answer:
      "Use the Contact page to message us. We'll also publish official support details there when they're available.",
  },
];

export default function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<string>(
    faqs[0].question
  );
  const [search, setSearch] = useState("");

  const filteredFaqs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return faqs;
    }

    return faqs.filter((faq) => {
      return (
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
      );
    });
  }, [search]);

  const recentQuestions = faqs.slice(0, 5);

  const openRecentQuestion = (question: string) => {
    setSearch("");
    setOpenQuestion(question);

    window.setTimeout(() => {
      document
        .getElementById("frequently-asked-questions")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 0);
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }) }} />
      {/* =====================================================
          SAME HEADER AS HOMEPAGE
      ===================================================== */}

      {/* =====================================================
          FAQ PAGE TITLE
      ===================================================== */}

      <section className={styles.titleBar}>
        <div className={styles.container}>
          <h1>FAQ</h1>

          <div className={styles.breadcrumb}>
            <Link href="/">
              <Home />
              <span>Home</span>
            </Link>

            <ChevronRight />

            <span>FAQ</span>
          </div>
        </div>
      </section>

      {/* =====================================================
          FAQ MAIN CONTENT
      ===================================================== */}

      <section className={styles.faqSection}>
        <div className={`${styles.container} ${styles.faqLayout}`}>
          {/* LEFT SIDEBAR */}

          <aside className={styles.sidebar}>
            <div className={styles.searchBox}>
              <input
                type="search"
                value={search}
                placeholder="Search"
                aria-label="Search frequently asked questions"
                onChange={(event) => {
                  setSearch(event.target.value);

                  const value = event.target.value
                    .trim()
                    .toLowerCase();

                  if (!value) {
                    setOpenQuestion(faqs[0].question);
                    return;
                  }

                  const firstMatch = faqs.find((faq) => {
                    return (
                      faq.question
                        .toLowerCase()
                        .includes(value) ||
                      faq.answer
                        .toLowerCase()
                        .includes(value)
                    );
                  });

                  setOpenQuestion(
                    firstMatch ? firstMatch.question : ""
                  );
                }}
              />

              <Search aria-hidden="true" />
            </div>

            <h2>Recent Questions</h2>

            <div className={styles.recentCard}>
              {recentQuestions.map((faq) => (
                <button
                  key={faq.question}
                  type="button"
                  onClick={() =>
                    openRecentQuestion(faq.question)
                  }
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </aside>

          {/* RIGHT FAQ CONTENT */}

          <div
            className={styles.content}
            id="frequently-asked-questions"
          >
            <h2>Frequently Asked Questions</h2>
            <p>Answers to the questions we get asked most — about finding jobs, applying, employer checks and your account.</p>

            <div className={styles.questions}>
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq) => {
                  const isOpen =
                    openQuestion === faq.question;

                  return (
                    <article
                      key={faq.question}
                      className={`${styles.question} ${
                        isOpen
                          ? styles.questionOpen
                          : ""
                      }`}
                    >
                      <button
                        type="button"
                        className={styles.questionButton}
                        aria-expanded={isOpen}
                        onClick={() => {
                          setOpenQuestion(
                            isOpen ? "" : faq.question
                          );
                        }}
                      >
                        <span>{faq.question}</span>

                        <ChevronDown
                          className={styles.chevron}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className={styles.answer}>
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </article>
                  );
                })
              ) : (
                <div className={styles.noResults}>
                  <Search aria-hidden="true" />

                  <h3>No questions found</h3>

                  <p>
                    Try another keyword or clear the
                    search field.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
