import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Remote Work From Home Jobs in the UK",
  "Find current remote jobs in the UK from verified employers. Browse work-from-home vacancies by role, sector and employment type on UKJobAlert.",
  "/jobs/remote"
);

export default function RemoteJobsPage() {
  return (
    <SeoJobResults
      mode="remote"
      eyebrow="Work from home opportunities"
      title="Remote jobs in the UK"
      description="Work-from-home roles from verified UK employers. Each listing shows the employer, the role details and how to apply, so you can decide before you apply."
    />
  );
}
