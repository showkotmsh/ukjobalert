import { pageMetadata } from "@/lib/seo";
import SeoJobResults from "@/components/seo-job-results";

export const metadata = pageMetadata(
  "NHS Jobs in the UK | UK Job Alert",
  "Find NHS jobs in the UK and visa-sponsorship roles with UK healthcare employers. Browse visa-sponsorship jobs listed on UK Job Alert and search for NHS employers.",
  "/jobs/nhs"
);

export default function NhsJobsPage() {
  return (
    <SeoJobResults
      mode="visa"
      eyebrow="Healthcare jobs in the UK"
      title="NHS Jobs in the UK"
      description="These are the NHS and healthcare roles with visa sponsorship listed on UKJobAlert right now. Use the full jobs search to look for NHS employers and healthcare roles."
    />
  );
}
