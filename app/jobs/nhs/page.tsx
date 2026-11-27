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
      description="NHS employers are among the UK's largest sponsors of overseas healthcare workers. Below are the visa-sponsorship jobs currently listed on UK Job Alert. Use the full jobs search to look for NHS employers and healthcare roles."
    />
  );
}
