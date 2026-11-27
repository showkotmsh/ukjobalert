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
      mode="remote"
      eyebrow="Jobs in Birmingham"
      title="Jobs in Birmingham"
      description="Browse the remote-friendly jobs currently listed on UK Job Alert that you can do from Birmingham. Use the full jobs search to filter by location and find more roles based in Birmingham."
    />
  );
}
