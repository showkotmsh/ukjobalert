import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Company not found",
  description: "This company profile does not exist or is no longer available.",
  robots: { index: false, follow: false },
};

/**
 * Shown with a real HTTP 404 status for unknown company IDs and other
 * unmatched URLs under /companies. The [slug] segment's own not-found
 * page covers known IDs that are not verified.
 */
export default function CompanyNotFound() {
  return (
    <main style={{ maxWidth: 720, margin: "64px auto", padding: "0 20px", textAlign: "center" }}>
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>Company not found</h1>
      <p style={{ color: "#475569", lineHeight: 1.6 }}>
        This company profile does not exist or is no longer available. Try
        browsing companies or the latest vacancies instead.
      </p>
      <p>
        <Link href="/companies" style={{ color: "#C8102E" }}>
          Browse companies
        </Link>
        {" · "}
        <Link href="/jobs" style={{ color: "#C8102E" }}>
          Browse jobs
        </Link>
      </p>
    </main>
  );
}
