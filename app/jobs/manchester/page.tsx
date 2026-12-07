import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in Manchester – Free Job Alerts",
  "Search Manchester jobs and set free job alerts on UKJobAlert. Popular searches include care, warehouse, hospitality, retail, cleaning and construction roles.",
  "/jobs/manchester"
);

export default function ManchesterJobsPage() {
  return (
    <SeoJobResults
      mode="manchester"
      emptyTitle="No Manchester vacancies listed right now"
      eyebrow="Jobs in Manchester"
      title="Jobs in Manchester"
      description="Looking for work in Manchester? Job seekers often search here for care, warehouse, hospitality, retail, cleaning and construction roles. Set a free job alert and we will email you when a matching Manchester role is listed."
    />
  );
}
