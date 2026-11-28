"use client";
import Link from "next/link";
import styles from "./page.module.css";

export default function Page() {
  return <main className={styles.page}>
    <section className={styles.hero}><div className={styles.container}>
      <span>TRUST & SAFETY</span><h1>Security & Privacy</h1><p>How we keep accounts safe, check employers, and help you spot risky recruitment.</p>
    </div></section>
    <section className={styles.content}><div className={styles.container}>
      <div className={styles.layout}>
        <aside className={styles.side}><strong>On this page</strong><a href="#approach">Security Approach</a><a href="#verification">Employer Verification</a><a href="#accounts">Account Safety</a><a href="#jobseekers">Job Seeker Safety</a><a href="#privacy">Privacy by Feature</a><a href="#report">Report a Concern</a></aside>
        <article className={styles.article}>
<section id="approach"><h2>1. Our Security Approach</h2><p>We use role-based access, employer checks and controlled posting permissions. The real security checks run in the backend — not just in what you see on screen.</p></section>
<section id="verification"><h2>2. Employer Verification</h2><p>Employers must finish the verification flow before they can post. That means checking the UK company details they give us against Companies House records, and the company must be active.</p><p>A “Verified Employer” badge must only reflect the actual stored verification status; it must not be granted solely because a company name appears legitimate.</p></section>
<section id="accounts"><h2>3. Account Safety</h2><p>Keep your account safe —</p><ul><li>Use a strong, unique password.</li><li>Never share login codes, reset links or passwords.</li><li>Be wary of messages asking for money or login details.</li><li>Report suspicious jobs or account activity through the support channel.</li></ul></section>
<section id="jobseekers"><h2>4. Safety for Job Seekers</h2><p>Check anything unusual before you share personal or financial details. Real recruitment should never ask for your passwords or unrelated account details.</p></section>
<section id="privacy"><h2>5. Privacy by Feature</h2><p>Your profile and recruitment details should only show where a feature needs them, and only as you've chosen in your settings. Candidate contact details should only be used for real recruitment.</p></section>
<section id="report"><h2>6. Reporting Security Concerns</h2><p>See the Contact page for support options. Don't include passwords or login codes in a report.</p></section></article>
      </div>
    </div></section>
    <footer className={styles.footer}><div className={styles.container}>© UKJobAlert · <Link href="/">Home</Link></div></footer>
  </main>
}
