import type { Metadata } from "next";
import { SITE_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Post UK Job Vacancies for Free and Find Candidates",
  description:
    "Post UK job vacancies for free on UKJobAlert after company verification. Employer accounts complete a company information check before publishing and managing job listings.",
  alternates: {
    canonical: "/employers",
  },
  openGraph: {
    type: "website",
    url: "/employers",
    title: "Post UK Job Vacancies for Free and Find Candidates | UKJobAlert",
    description:
      "Post UK job vacancies for free and manage them on UKJobAlert after completing the employer company information check.",
    images: [SITE_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function EmployersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
