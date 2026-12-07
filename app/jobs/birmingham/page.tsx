import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in Birmingham – Free Job Alerts",
  "Search Birmingham jobs and set free job alerts on UKJobAlert. Popular searches include care, warehouse, hospitality, retail, cleaning and construction roles.",
  "/jobs/birmingham"
);

export default function BirminghamJobsPage() {
  return (
    <SeoJobResults
      mode="birmingham"
      emptyTitle="No Birmingham vacancies listed right now"
      eyebrow="Jobs in Birmingham"
      title="Jobs in Birmingham"
      description="Looking for work in Birmingham? Job seekers often search here for care, warehouse, hospitality, retail, cleaning and construction roles. Set a free job alert and we will email you when a matching Birmingham role is listed."
    />
  );
}
