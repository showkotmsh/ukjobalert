import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "NHS Jobs in the UK | UK Job Alert",
  "These are the NHS roles listed on UKJobAlert right now. Use the full jobs search to look for NHS employers and healthcare roles.",
  "/jobs/nhs"
);

export default function NhsJobsPage() {
  return (
    <SeoJobResults
      mode="nhs"
      eyebrow="Healthcare jobs in the UK"
      title="NHS Jobs in the UK"
      description="These are the NHS roles listed on UKJobAlert right now. Use the full jobs search to look for NHS employers and healthcare roles."
    />
  );
}
