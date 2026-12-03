import Home, { type HomeJob } from "./home-client";
import { getPublicJobs } from "@/lib/public-jobs";
import { pageMetadata, SITE_TITLE, SITE_DESCRIPTION, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata(SITE_TITLE, SITE_DESCRIPTION, "/");

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "UKJobAlert",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "UKJobAlert",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-GB",
    },
  ],
};

export default async function Page() {
  let jobs: HomeJob[] = [];
  let loadError = false;
  try { jobs = (await getPublicJobs()).slice(0, 8); }
  catch (error) { console.error("Homepage vacancies unavailable", error); loadError = true; }
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
    <link
      rel="preload"
      as="image"
      href="/images/grow-team-header-mobile.webp"
      media="(max-width: 700px)"
      fetchPriority="high"
    />
    <link
      rel="preload"
      as="image"
      href="/images/grow-team-hero-2172.webp"
      imageSrcSet="/images/grow-team-hero-960.webp 960w, /images/grow-team-hero-1440.webp 1440w, /images/grow-team-hero-2172.webp 2172w"
      imageSizes="100vw"
      media="(min-width: 701px)"
      fetchPriority="high"
    />
    <Home initialJobs={jobs} loadError={loadError} />
  </>;
}
