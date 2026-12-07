import type { Metadata } from "next";

export const SITE_URL = "https://www.ukjobalert.com";
export const SITE_TITLE = "Find Free UK Jobs & Vacancies from Verified Employers | UKJobAlert";
export const SITE_DESCRIPTION = "Find free UK jobs by role, location and sector. Explore full-time, part-time and remote vacancies from verified employers, and apply through UKJobAlert.";
export const SITE_IMAGE = `${SITE_URL}/images/grow-team-hero-1440.webp`;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const baseTitle = title.replace(/ \| UK Job Alert$/i, "").replace(/ \| UKJobAlert$/i, "").trim();
  const fullTitle = `${baseTitle} | UKJobAlert`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, type: "website", siteName: "UKJobAlert", images: [{ url: SITE_IMAGE, width: 1440, height: 480, alt: "UKJobAlert - Find free UK jobs from verified employers" }] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [SITE_IMAGE] },
  };
}
