import type { Metadata } from "next";
import { Suspense } from "react";
import GlobalNavigationLoader from "@/components/GlobalNavigationLoader";
import { Inter, Roboto } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import WhatsAppChat from "@/components/whatsapp-chat";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, SITE_IMAGE } from "@/lib/seo";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-roboto",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | UKJobAlert" },
  description: SITE_DESCRIPTION,
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/_next/image?url=%2Ficon.png&w=64&q=75", sizes: "64x64" }],
    shortcut: "/_next/image?url=%2Ficon.png&w=32&q=75",
    apple: "/_next/image?url=%2Ficon.png&w=256&q=75",
  },
  openGraph: {
    type: "website",
    siteName: "UKJobAlert",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    images: [{ url: SITE_IMAGE, width: 1440, height: 480, alt: "UKJobAlert — Find free UK jobs from verified employers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${inter.variable}`}>
        <Suspense fallback={null}><GlobalNavigationLoader /></Suspense>
        <SiteHeader />
        {children}
        <WhatsAppChat />
      </body>
    </html>
  );
}
