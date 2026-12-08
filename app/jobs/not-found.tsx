import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Job Not Found",
  description: "This job may have been removed, filled or expired.",
  robots: { index: false, follow: false },
};

/**
 * Shown with a real HTTP 404 status for unknown job slugs and other
 * unmatched URLs under /jobs. The [slug] segment's own not-found page
 * covers known slugs that are not public.
 */
export default function JobNotFound() {
  return (
    <main style={{ maxWidth: 720, margin: "64px auto", padding: "0 20px", textAlign: "center" }}>
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>Job Not Found</h1>
      <p style={{ color: "#475569", lineHeight: 1.6 }}>
        This job may have been removed, filled or expired. Try browsing the
        latest vacancies instead.
      </p>
      <p>
        <Link href="/jobs" style={{ color: "#C8102E" }}>
          Browse jobs
        </Link>
        {" · "}
        <Link href="/" style={{ color: "#C8102E" }}>
          Back to the homepage
        </Link>
      </p>
    </main>
  );
}
