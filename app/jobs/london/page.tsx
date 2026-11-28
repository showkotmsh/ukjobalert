import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in London | UK Job Alert",
  "Looking for work in London? These are the London roles listed on UKJobAlert right now. Use the full jobs search to filter by place and find more London roles.",
  "/jobs/london"
);

export default function LondonJobsPage() {
  return (
    <SeoJobResults
      mode="london"
      emptyTitle="No London vacancies listed right now"
      eyebrow="Jobs in London"
      title="Jobs in London"
      description="Looking for work in London? These are the London roles listed on UKJobAlert right now. Use the full jobs search to filter by place and find more London roles."
    />
  );
}
