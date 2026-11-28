import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in Birmingham | UK Job Alert",
  "Browse remote-friendly jobs you can do from Birmingham, UK. Find work-from-home and hybrid roles listed on UK Job Alert, and search all UK jobs by location.",
  "/jobs/birmingham"
);

export default function BirminghamJobsPage() {
  return (
    <SeoJobResults
      mode="remote" emptyTitle="No Birmingham vacancies listed right now"
      eyebrow="Jobs in Birmingham"
      title="Jobs in Birmingham"
      description="Looking for work in Birmingham? These are the Birmingham roles listed on UKJobAlert right now. Use the full jobs search to filter by place and find more Birmingham roles."
    />
  );
}
