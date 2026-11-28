import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in Birmingham | UK Job Alert",
  "Looking for work in Birmingham? These are the Birmingham roles listed on UKJobAlert right now. Use the full jobs search to filter by place and find more Birmingham roles.",
  "/jobs/birmingham"
);

export default function BirminghamJobsPage() {
  return (
    <SeoJobResults
      mode="birmingham"
      emptyTitle="No Birmingham vacancies listed right now"
      eyebrow="Jobs in Birmingham"
      title="Jobs in Birmingham"
      description="Looking for work in Birmingham? These are the Birmingham roles listed on UKJobAlert right now. Use the full jobs search to filter by place and find more Birmingham roles."
    />
  );
}
