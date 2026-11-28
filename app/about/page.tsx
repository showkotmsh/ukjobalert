"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, CheckCircle2, CircleHelp, Search, ShieldCheck, UsersRound } from "lucide-react";
import styles from "./about.module.css";

const principles = [
  { number: "01", title: "Clarity", icon: Search, description: "Role, place, job type and how to apply, easy to see." },
  { number: "02", title: "Employer checks", icon: ShieldCheck, description: "No posting until the company's details pass our check." },
  { number: "03", title: "Careful discovery", icon: BadgeCheck, description: "A check adds context, but still check every job yourself." },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>ABOUT UKJOBALERT</span>
          <h1>Job hunting's hard enough. <em>Finding the job shouldn't be.</em></h1>
          <p>UKJobAlert is free — for job seekers and for verified UK employers. We show clear vacancy details, check employers, and link you straight to how to apply.</p>
          <div className={styles.heroActions}>
            <Link href="/jobs" className={styles.primaryButton}>Explore jobs <ArrowRight /></Link>
            <Link href="/employer" className={styles.outlineButton}>For employers <ArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.container}>
          <div className={styles.freeGrid}>
            <article className={styles.freeCard}><Search /><span>FOR JOB SEEKERS</span><h2>100% Free Job Hunting</h2><p>Search, check the details, and apply through the employer's own route. You don't pay us anything.</p><Link href="/jobs">Browse free jobs <ArrowRight /></Link></article>
            <article className={styles.freeCard}><BriefcaseBusiness /><span>FOR VERIFIED EMPLOYERS</span><h2>100% Free Job Posting</h2><p>If you're a verified UK employer, you can post and manage vacancies free. No posting fee, no subscription.</p><Link href="/post-job">Post a free job <ArrowRight /></Link></article>
          </div>

          <section className={styles.principle}>
            <span className={styles.eyebrowDark}>THE PRINCIPLE</span>
            <h2>Useful job info should be easy to find, easy to understand, and come with a clear way to apply.</h2>
            <p>That's how we present every vacancy.</p>
          </section>

          <section className={styles.story}>
            <div><span className={styles.eyebrowDark}>WHY WE EXIST</span><h2>Job hunting takes effort. <span>The site shouldn't add confusion.</span></h2></div>
            <div><p>You need the basics fast: what the job is, where it is, what hours it offers, and how to apply.</p><p>Employers need a simple, free way to post real jobs without turning a listing into an advert. That's what we're building.</p> </div>
          </section>

          <section className={styles.focus}>
            <span className={styles.eyebrowDark}>WHAT WE FOCUS ON</span><h2>Three things that matter.</h2><p className={styles.intro}>The platform is designed around useful information rather than decorative features.</p>
            <div className={styles.values}>{principles.map(({number,title,icon:Icon,description})=><article key={number}><div className={styles.valueTop}><span>{number}</span><Icon /></div><h3>{title}</h3><p>{description}</p></article>)}</div>
          </section>

          <section className={styles.verification}>
            <div><span className={styles.eyebrow}>EMPLOYER VERIFICATION</span><h2>An extra check before an employer can post.</h2><p>They have to give company details first. We check them against public Companies House records, and some need a closer look.</p><p className={styles.disclaimer}>A check confirms the details at the time — it doesn't guarantee the job or the outcome.</p><Link href="/employer/verification">Read the employer verification process <ArrowRight /></Link></div>
            <div className={styles.verifyIcon}><ShieldCheck /></div>
          </section>

          <div className={styles.audienceGrid}>
            <article><UsersRound /><h2>For job seekers</h2><h3>A focused place to find live vacancies.</h3><p>Search roles, check the important details, and follow the employer's application route when it fits. Job hunting here is free.</p><Link href="/jobs">Browse jobs <ArrowRight /></Link></article>
            <article><BriefcaseBusiness /><h2>For employers</h2><h3>A simple, free way to publish and manage vacancies.</h3><p>Pass the company checks, write clear listings, and manage live jobs from your employer account. No posting fees.</p><Link href="/employer">Employer information <ArrowRight /></Link></article>
          </div>

          <section className={styles.bottomCta}><div><span className={styles.eyebrowDark}>CURRENT VACANCIES</span><h2>See what employers are hiring for now.</h2><p>Explore UK opportunities from employers using the platform.</p></div><Link href="/jobs" className={styles.primaryButton}>Find jobs <ArrowRight /></Link></section>
          <div className={styles.note}><CheckCircle2 /><span>Free access doesn't remove the need to check each job's details carefully.</span><Link href="/faq"><CircleHelp /> FAQ</Link></div>
        </div>
      </section>
    </main>
  );
}
