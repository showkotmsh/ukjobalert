import type { Metadata } from "next";
import { SITE_IMAGE } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata: Metadata = {
  title: "Visa Sponsorship Jobs in the UK",
  description:
    "Browse current UK jobs where the employer has stated that visa sponsorship may be available. Check each vacancy carefully before applying.",
  alternates: { canonical: "/jobs/visa-sponsorship" },
  openGraph: {
    title: "Visa Sponsorship Jobs in the UK | UKJobAlert",
    description:
      "Browse UK vacancies where the employer has stated that visa sponsorship may be available.",
    url: "/jobs/visa-sponsorship",
    type: "website",
    images: [SITE_IMAGE],
  },
};

export default function VisaSponsorshipJobsPage() {
  return (
    <SeoJobResults
      mode="visa"
      eyebrow="Visa sponsorship opportunities"
      title="UK jobs with visa sponsorship"
      description="These are the UK roles where the employer has said visa sponsorship may be available. Eligibility, the role and the sponsorship decision are down to the employer — always read the full listing first."
    />
  );
}
