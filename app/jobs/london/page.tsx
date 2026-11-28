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
      mode="remote" emptyTitle="No London vacancies listed right now"
      eyebrow="Jobs in London"
      title="Jobs in London"
      description="Looking for work in London? These are the London roles listed on UKJobAlert right now. Use the full jobs search to filter by place and find more London roles."
    />
  );
}
