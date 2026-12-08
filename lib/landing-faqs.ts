// Frequently asked questions for the six SEO landing pages
// (/jobs/london, /jobs/manchester, /jobs/birmingham, /jobs/nhs,
// /jobs/remote and /jobs/visa-sponsorship).
//
// The "how many jobs" answer is built from the live job count at render
// time, so it says 0 when that is the truth and updates when jobs appear.
// Salary figures appear only where a named public source was checked:
// NHS Agenda for Change bands (NHS Employers) and the Skilled Worker
// minimum salary (GOV.UK). Pages without a solid source have no salary
// question rather than a guessed figure.

export type LandingPageMode =
  | "london"
  | "manchester"
  | "birmingham"
  | "nhs"
  | "remote"
  | "visa";

export type LandingFaq = {
  question: string;
  answer: string;
  source?: { label: string; url: string };
};

const PAGE_LABELS: Record<LandingPageMode, string> = {
  london: "London",
  manchester: "Manchester",
  birmingham: "Birmingham",
  nhs: "NHS",
  remote: "remote",
  visa: "visa sponsorship",
};

function countAnswer(label: string, jobCount: number): string {
  if (jobCount === 0) {
    return `There are 0 ${label} jobs listed on UKJobAlert right now. New vacancies appear as soon as a verified employer posts one, so set up a free job alert and you will be emailed as soon as a matching role is published.`;
  }
  if (jobCount === 1) {
    return `There is 1 ${label} job listed on UKJobAlert right now. Set up a free job alert and you will be emailed as soon as another matching role is published.`;
  }
  return `There are ${jobCount} ${label} jobs listed on UKJobAlert right now. Set up a free job alert and you will be emailed as soon as another matching role is published.`;
}

function alertsAnswer(label: string): string {
  return `Create a free UKJobAlert account, then sign in and open Job alerts in your account to save a search for ${label} jobs. We will email you when a new matching job is published. Your saved job searches are private to your account.`;
}

const EXTRA_FAQS: Record<LandingPageMode, LandingFaq[]> = {
  london: [
    {
      question: "Do I need an account to browse London jobs?",
      answer: `No. You can browse every London vacancy on this page without signing in. You only need a free account if you want to save jobs or set up a job alert that emails you when a new London role is published.`,
    },
    {
      question: "Can I apply for a London job if I do not live in London?",
      answer: `It depends on the job. This page lists roles whose location names London, so check the location and description on each listing before you apply. UKJobAlert does not add any location requirements of its own.`,
    },
  ],
  manchester: [
    {
      question:
        "Do Manchester job listings show whether a job is full-time or part-time?",
      answer: `Yes, when the employer provides it. Each listing shows the job type - for example full-time, part-time or contract - along with the location, category and salary. You can also narrow the Browse jobs page by job type.`,
    },
    {
      question: "How often are new Manchester jobs added?",
      answer: `There is no fixed schedule: a new Manchester job appears here as soon as a verified employer posts a vacancy with Manchester in its location. A free job alert is the fastest way to hear about the next one.`,
    },
  ],
  birmingham: [
    {
      question: "Do Birmingham job listings show the salary?",
      answer: `A salary is shown on a listing when the employer provides one. If no salary is shown, the employer did not give one. UKJobAlert does not estimate or invent salaries.`,
    },
    {
      question: "How do I apply for a Birmingham job on UKJobAlert?",
      answer: `Open the listing to read the full description, salary, location and closing date, then hit Apply. You will go to the employer's own application link, or the way they asked for applications.`,
    },
  ],
  nhs: [
    {
      question: "How much do NHS jobs pay?",
      answer: `NHS pay in England follows the Agenda for Change bands. For example, Band 5 roles pay £32,073 to £39,043 a year from 1 April 2026, and Band 2 roles start at £25,272 a year. The exact band and salary for a role are shown on its listing when the employer provides them. Source: NHS Employers, NHS Terms and Conditions of Service Handbook, Annex 2 (England pay bands).`,
      source: {
        label:
          "NHS Employers - NHS Terms and Conditions of Service Handbook, Annex 2",
        url: "https://www.nhsemployers.org/publications/tchandbook",
      },
    },
    {
      question: "Are NHS jobs on UKJobAlert only clinical roles?",
      answer: `No. This page lists vacancies from employers whose company name contains "NHS", which can include clinical, support and administrative roles. Check the job title and description on each listing to see what the role involves.`,
    },
  ],
  remote: [
    {
      question: 'What does "remote" mean on UKJobAlert?',
      answer: `A remote job is one the employer marked with a remote workplace type when posting it. Always read the listing itself: some employers expect occasional office visits or UK-based working, and those details are in the employer's own description.`,
    },
    {
      question: "How do I know if a remote job is really fully remote?",
      answer: `Check the location and description on the listing. UKJobAlert shows the location exactly as the employer gave it, and any office days or travel expectations will be in the employer's own description. If the listing does not say, ask the employer before you apply.`,
    },
  ],
  visa: [
    {
      question: "What salary do I need for a Skilled Worker visa?",
      answer: `You usually need to be paid at least £41,700 a year or the going rate for your occupation, whichever is higher. Some healthcare and education roles have different rules, and the minimum can be lower in some cases. Always check the current rules on GOV.UK before relying on a figure. Source: GOV.UK, "Skilled Worker visa: Your job".`,
      source: {
        label: "GOV.UK - Skilled Worker visa: Your job",
        url: "https://www.gov.uk/skilled-worker-visa/your-job",
      },
    },
    {
      question: "Does a visa sponsorship job guarantee I will get a visa?",
      answer: `No. A listing appears here when the employer marked the role as offering visa sponsorship. You still need a job offer from a Home Office-approved employer, a certificate of sponsorship from that employer, and you must meet all the Skilled Worker requirements. UKJobAlert checks that a company exists on Companies House; it does not check Home Office sponsor licences, so check the employer and the current GOV.UK rules before you apply.`,
    },
  ],
};

export function getLandingFaqs(
  mode: LandingPageMode,
  jobCount: number,
): LandingFaq[] {
  const label = PAGE_LABELS[mode];
  return [
    {
      question: `How many ${label} jobs are there on UKJobAlert right now?`,
      answer: countAnswer(label, jobCount),
    },
    {
      question: `How do I get alerts for new ${label} jobs?`,
      answer: alertsAnswer(label),
    },
    ...EXTRA_FAQS[mode],
  ];
}
