import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in London | UK Job Alert",
  "Browse remote-friendly jobs you can do from London, UK. Find work-from-home and hybrid roles listed on UK Job Alert, and search all UK jobs by location.",
  "/jobs/london"
);

export default function LondonJobsPage() {
  return (
    <SeoJobResults
      mode="remote"
      eyebrow="Jobs in London"
      title="Jobs in London"
      description="Browse the remote-friendly jobs currently listed on UK Job Alert that you can do from London. Use the full jobs search to filter by location and find more roles based in London."
    />
  );
}
