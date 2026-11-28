import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "Jobs in Manchester | UK Job Alert",
  "Looking for work in Manchester? These are the Manchester roles listed on UKJobAlert right now. Use the full jobs search to filter by place and find more Manchester roles.",
  "/jobs/manchester"
);

export default function ManchesterJobsPage() {
  return (
    <SeoJobResults
      mode="manchester"
      emptyTitle="No Manchester vacancies listed right now"
      eyebrow="Jobs in Manchester"
      title="Jobs in Manchester"
      description="Looking for work in Manchester? These are the Manchester roles listed on UKJobAlert right now. Use the full jobs search to filter by place and find more Manchester roles."
    />
  );
}
