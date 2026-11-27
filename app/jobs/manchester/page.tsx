import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in Manchester | UK Job Alert",
  "Browse remote-friendly jobs you can do from Manchester, UK. Find work-from-home and hybrid roles listed on UK Job Alert, and search all UK jobs by location.",
  "/jobs/manchester"
);

export default function ManchesterJobsPage() {
  return (
    <SeoJobResults
      mode="remote"
      eyebrow="Jobs in Manchester"
      title="Jobs in Manchester"
      description="Browse the remote-friendly jobs currently listed on UK Job Alert that you can do from Manchester. Use the full jobs search to filter by location and find more roles based in Manchester."
    />
  );
}
