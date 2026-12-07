import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "NHS Jobs in the UK – Free Job Alerts",
  "Search NHS jobs and set free job alerts on UKJobAlert. Popular searches include care, nursing, support, admin and cleaning roles in the NHS.",
  "/jobs/nhs"
);

export default function NhsJobsPage() {
  return (
    <SeoJobResults
      mode="nhs"
      eyebrow="Healthcare jobs in the UK"
      title="NHS Jobs in the UK"
      description="Looking for NHS work? Job seekers often search here for care, nursing, support, admin and cleaning roles in the NHS. Set a free job alert and we will email you when a matching NHS role is listed."
    />
  );
}
