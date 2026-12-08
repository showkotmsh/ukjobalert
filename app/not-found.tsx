import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist or has been removed.",
  robots: { index: false, follow: false },
};

/**
 * Root not-found page, rendered with a real HTTP 404 status whenever a
 * route calls notFound() and no closer not-found.tsx exists.
 */
export default function NotFound() {
  return (
    <main style={{ maxWidth: 720, margin: "64px auto", padding: "0 20px", textAlign: "center" }}>
      <h1 style={{ fontSize: 32, marginBottom: 12 }}>Page not found</h1>
      <p style={{ color: "#475569", lineHeight: 1.6 }}>
        The page you are looking for does not exist or has been removed.
      </p>
      <p>
        <Link href="/" style={{ color: "#C8102E" }}>
          Back to the homepage
        </Link>
        {" · "}
        <Link href="/jobs" style={{ color: "#C8102E" }}>
          Browse jobs
        </Link>
      </p>
    </main>
  );
}
