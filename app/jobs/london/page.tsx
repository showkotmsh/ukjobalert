import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in London – Free Job Alerts",
  "Search London jobs and set free job alerts on UKJobAlert. Popular searches include care, warehouse, hospitality, retail, cleaning and construction roles.",
  "/jobs/london"
);

export default function LondonJobsPage() {
  return (
    <SeoJobResults
      mode="london"
      emptyTitle="No London vacancies listed right now"
      eyebrow="Jobs in London"
      title="Jobs in London"
      description="Looking for work in London? Job seekers often search here for care, warehouse, hospitality, retail, cleaning and construction roles. Set a free job alert and we will email you when a matching London role is listed."
    />
  );
}
