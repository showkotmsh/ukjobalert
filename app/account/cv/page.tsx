import type { Metadata } from "next";
import AccountNav from "@/components/AccountNav";
import CvClient from "./CvClient";
import styles from "../accountSubpage.module.css";

export const metadata: Metadata = {
  title: { absolute: "My CV | UKJobAlert" },
  description:
    "Upload your CV as a PDF and add your profile details. Only verified employers can see your CV.",
  robots: { index: false, follow: false },
};

/**
 * CV upload page for signed-in job seekers, at /account/cv.
 * Linked from the account navigation (AccountNav) and from the account
 * dashboard. The page itself is noindex (see the account layout and the
 * metadata above) and the form is only usable while signed in.
 */
export default function CvPage() {
  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <AccountNav />
        <main className={styles.content}>
          <CvClient />
        </main>
      </div>
    </div>
  );
}
