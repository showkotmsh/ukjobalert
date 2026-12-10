export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  sourceName: string;
  sourceUrl: string;
  sourceDate: string;
  body: string[];
  category: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "national-living-wage-rise-april-2027",
    category: "Pay",
    image: "https://images.pexels.com/photos/5277968/pexels-photo-5277968.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "British pound coins and banknotes",
    imageCredit: "Alaur Rahman / Pexels",
    title: "National Living Wage to rise to £13.21 an hour from April 2027",
    excerpt: "From 1 April 2027, the National Living Wage for workers aged 21 and over rises to £13.21 an hour. The rates for younger workers and apprentices rise too.",
    date: "2026-12-06",
    sourceName: "GOV.UK",
    sourceUrl: "https://www.gov.uk/national-minimum-wage-rates",
    sourceDate: "26 November 2026",
    body: [
      "From 1 April 2027, the National Living Wage for workers aged 21 and over will rise to £13.21 an hour, up from £12.71. The new rates are set out on GOV.UK, which confirms that minimum wage rates change on 1 April every year.",
      "The other rates rise at the same time. Workers aged 18 to 20 will be paid at least £11.27 an hour, up from £10.85, an increase of 42p. Workers under 18 and apprentices will be paid at least £8.31 an hour, up from £8.00, an increase of 31p. The National Living Wage itself rises by 50p an hour.",
      "For someone working 37.5 hours a week, the new National Living Wage works out at £495.38 a week before tax, compared with £476.63 a week at the current rate. That is an extra £18.75 a week before tax for a full-time worker on that pattern of hours.",
      "The National Living Wage has applied to workers aged 21 and over since 1 April 2024. Younger workers are covered by the National Minimum Wage instead, with a separate rate for each age band. The apprentice rate applies to apprentices under 19, and to apprentices aged 19 or over who are in the first year of their apprenticeship.",
      "Employers must pay at least the rate for a worker's age group. The rates are a legal minimum, not a suggested rate of pay, and they apply however a worker is paid, including by the hour, by salary, or by piecework. Workers who are paid less than the minimum for their age should first raise it with their employer, and GOV.UK advises that they can contact Acas if the problem is not resolved.",
      "The change matters most for people in lower-paid work, including many jobs in care, retail, hospitality, cleaning and warehouse work, where pay is often set at or close to the legal minimum. If you are looking for work now, it is worth checking the rate that will apply from April when you compare advertised salaries, especially for jobs that start in the spring.",
      "It also matters for employers, who need to plan their pay budgets for the new tax year and make sure their payroll systems apply the right rate from 1 April. Anyone who is unsure which rate applies to them can check the age bands and the current and future rates on GOV.UK.",
    ],
  },
  {
    slug: "uk-unemployment-falls-to-4-6-per-cent",
    category: "Jobs Market",
    image: "https://images.pexels.com/photos/28763113/pexels-photo-28763113.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "Workers crossing a busy London street",
    imageCredit: "Airam Dato-on / Pexels",
    title: "UK unemployment falls to 4.6% as the employment rate rises to 75.4%",
    excerpt: "The latest ONS labour market figures show unemployment at 4.6% in July to September 2026, with employment up and vacancies still falling.",
    date: "2026-12-06",
    sourceName: "Office for National Statistics",
    sourceUrl: "https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/bulletins/uklabourmarket/latest",
    sourceDate: "17 November 2026",
    body: [
      "The UK unemployment rate was 4.6% in July to September 2026, according to the Office for National Statistics (ONS). That is down by 0.3 percentage points on the previous quarter and down by 0.3 percentage points on the same period a year earlier.",
      "The employment rate for people aged 16 to 64 was 75.4% in July to September 2026. That is up by 0.3 percentage points on the previous quarter and up by 0.4 percentage points on a year earlier. The economic inactivity rate, which covers people who are neither working nor looking for work, was 20.8%, down by 0.3 percentage points on the quarter and down by 0.1 percentage points on the year.",
      "Vacancies are still falling. The ONS estimates there were 690,000 vacancies in August to October 2026, down by 12,000 on the previous quarter and down by 57,000 on the same period a year earlier. Vacancies have now been falling for 24 consecutive periods, which shows that employers are advertising fewer new roles than they were.",
      "The number of payrolled employees is also lower than a year ago. It fell by 67,000, or 0.2%, between September 2025 and September 2026. An early estimate for October 2026 suggests payrolled employees were down by 95,000, or 0.3%, on the year. Early estimates can be revised, so that figure should be treated with care.",
      "The Claimant Count, which counts people claiming benefits mainly because they are unemployed, was 1.714 million in October 2026. That is higher than the month before and higher than a year earlier, which sits alongside the fall in the headline unemployment rate and shows that different measures of the labour market can move in different directions.",
      "Pay is still growing. Average weekly earnings in Great Britain rose by 3.9% in total pay, including bonuses, and by 3.8% in regular pay, excluding bonuses, in the year to September 2026. For jobseekers, that means wages are rising on average, even as the number of vacancies falls.",
      "Taken together, the figures paint a mixed picture. More people are in work and unemployment is lower, but employers are hiring more cautiously and there are fewer vacancies to apply for. That makes it more important than ever to apply promptly, tailor each application, and keep an eye on new vacancies as they appear.",
    ],
  },
  {
    slug: "thousands-new-jobs-young-people-apprenticeships",
    category: "Apprenticeships",
    image: "https://images.pexels.com/photos/9242821/pexels-photo-9242821.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "Young workers in hard hats training inside a factory",
    imageCredit: "Mikhail Nilov / Pexels",
    title: "Thousands of new jobs for young people as apprenticeship and work experience plans are unveiled",
    excerpt: "The government says 45,000 apprenticeships a year will be created from 2030, alongside 50,000 work experience placements a year for young people.",
    date: "2026-12-06",
    sourceName: "GOV.UK",
    sourceUrl: "https://www.gov.uk/government/news/thousands-of-new-jobs-for-young-people-as-reindustrialisation-to-drive-opportunity-across-the-country",
    sourceDate: "6 December 2026",
    body: [
      "Thousands of new jobs for young people are to be created through a new plan for apprenticeships and work experience, the government announced on 6 December 2026. The plan aims to create 45,000 apprenticeships a year from 2030, and 50,000 work experience placements a year.",
      "The plans are funded through a £2.5 billion youth employment drive announced at the Budget. They follow a review led by former Health Secretary Alan Milburn, which looked at how to improve opportunities for young people aged 16 to 24.",
      "Creative industries are a central part of the plan. A new Creative Places Skills Charter brings together more than 30 employers, including Amazon, the BBC and Rockstar Games, and aims to create 17,000 apprenticeships across 100 creative businesses in its first phase. The charter aims to create new jobs for young people and support local economies in every region.",
      "In the first phase of the charter, 1,500 apprenticeships and 3,000 work experience places will be created by organisations including Somerset House, the National Theatre, Channel 4, the V&A, and the Royal Ballet and Opera. The charter aims to ensure that young people from all backgrounds can access those opportunities.",
      "The government also says that more than 4,000 local employers have signed up to the Young Futures Jobs Programme, which is part of the same drive to create new jobs for young people. The announcement links the new jobs to the reindustrialisation of the UK, with the government saying that opportunity should reach every region.",
      "For young jobseekers, the message is that apprenticeships and work experience are becoming a bigger part of the route into work. An apprenticeship combines paid work with training, while a work experience placement gives a first taste of a workplace and a first entry on a CV. Both can help young people who are still deciding which career to follow.",
      "The plans will take time to deliver in full, with the 45,000 apprenticeships a year target set for 2030. In the meantime, young people can already look for apprenticeships, entry-level roles and work experience opportunities, and can keep an eye on new vacancies as employers sign up to the new programmes.",
    ],
  },
  {
    slug: "norway-chooses-british-helicopters-2000-uk-jobs",
    category: "Business",
    image: "https://images.pexels.com/photos/12564476/pexels-photo-12564476.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "A helicopter flying against a blue sky",
    imageCredit: "Rajesh S Balouria / Pexels",
    title: "Norway chooses British-built helicopters, supporting 2,000 UK jobs",
    excerpt: "Norway will buy AW101 Merlin helicopters built at Leonardo in Yeovil, supporting 2,000 jobs in the South-West of England.",
    date: "2026-12-06",
    sourceName: "GOV.UK",
    sourceUrl: "https://www.gov.uk/government/news/uk-jobs-and-security-boost-as-norway-chooses-british-helicopters-to-hunt-russian-submarines",
    sourceDate: "3 December 2026",
    body: [
      "Norway has chosen British-built helicopters to hunt Russian submarines, in a deal that will support 2,000 jobs in the South-West of England. The announcement was made on 3 December 2026, after a defence meeting in Shetland between the UK and Norwegian governments.",
      "Norway will buy AW101 Merlin helicopters built at Leonardo in Yeovil. The helicopters will be used by the Royal Navy for anti-submarine warfare, protecting offshore energy, undersea cables and shipping in the North Atlantic. The two countries also discussed Type 26 frigates at the meeting.",
      "The meeting brought together the Prime Minister, Andy Burnham, the Defence Secretary, Wes Streeting, and the Norwegian Defence Minister, Tore O. Sandvik. The government says the deal strengthens the defence partnership between the UK and Norway, and supports jobs and skills in British manufacturing.",
      "The Merlin has been in service with the UK since 2000, operating from Type 23 frigates, Type 45 destroyers and RFA Argus. Norway's coast guard has used the helicopter since 2019, and it is also used by Italy and Japan. The UK and Norway already work closely together on maritime security in the High North.",
      "Leonardo is the largest helicopter manufacturer in the UK, and exports from its Yeovil site go to more than 80 countries. The 2,000 jobs supported by the Norwegian order are in the South-West of England, where the helicopters are built and where much of the supply chain is based.",
      "For jobseekers, the deal is a reminder that large defence and manufacturing orders can support work well beyond the factory floor, including engineering, skilled trades, logistics and support roles. It also shows how export orders can help to sustain skilled jobs in a region over many years.",
      "The announcement is part of a wider programme of UK defence spending and cooperation with Norway, including work on frigates and maritime patrol. Jobseekers interested in defence and manufacturing can look for roles with Leonardo and its suppliers, as well as with other employers in the South-West.",
    ],
  },
];

export function getNewsArticle(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function formatNewsDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Newest stories, added 9 December 2026. They are added to the front of
// NEWS_ARTICLES so the news listing shows the latest stories first.
NEWS_ARTICLES.unshift(
  {
    slug: "uk-hiring-falls-again-pay-growth-slows",
    category: "Jobs Market",
    image: "https://images.pexels.com/photos/5439379/pexels-photo-5439379.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "A job candidate holding a CV during an interview",
    imageCredit: "Tima Miroshnichenko / Pexels",
    title: "UK hiring falls again in November as pay growth slows",
    excerpt:
      "Permanent placements and temporary billings fell for a second month running, while starting salaries rose at their slowest pace since May.",
    date: "2026-12-09",
    sourceName: "KPMG / REC",
    sourceUrl:
      "https://kpmg.com/uk/en/media/press-releases/2026/12/kpmg-and-rec-uk-report-on-jobs-december-2026.html",
    sourceDate: "7 December 2026",
    body: [
      "Hiring activity in the UK fell again in November, according to the latest KPMG and REC UK Report on Jobs, published on 7 December. Permanent placements and temporary billings both fell for a second month in a row, and pay trends weakened, in a sign that employers are still holding back on recruitment.",
      "The report is compiled by S&P Global from a survey of around 400 recruitment consultancies. It found that permanent placements fell at a modest pace, and more slowly than in October, while temporary billings fell at the steepest pace in over a year. Starting salaries still rose, but at the slowest rate since May.",
      "The number of people looking for work continued to rise in November. The report links the increase to redundancies and fewer job opportunities, which means more candidates are now competing for each vacancy. That is a difficult backdrop for jobseekers, and it makes a well-targeted application more important than ever.",
      "The picture varied by region. The Midlands recorded the sharpest fall in permanent placements, and the quickest since May, while the South of England also recorded a solid reduction. Placements rose modestly in the North of England and in London. On temporary work, the North of England was the only region where billings increased.",
      "For jobseekers, the message is to keep applying, but to apply well. A CV and covering letter that match the specific role, and that show the skills the employer asked for, stand a better chance when competition is high. Temporary work can also be a useful route in: it builds experience, keeps income coming in, and can lead to a permanent role. We will keep tracking the monthly Report on Jobs, and the official labour market figures, on this page.",
      "If you are looking for work now, it also helps to widen the search a little. Roles in a nearby town, a different shift pattern or a temporary contract can be a way into an employer, and they are worth considering alongside the permanent roles you really want.",
    ],
  },
  {
    slug: "nhs-agenda-for-change-pay-reform-offer-england",
    category: "NHS",
    image: "https://images.pexels.com/photos/6129681/pexels-photo-6129681.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "Hospital staff in scrubs talking with a patient",
    imageCredit: "RDNE Stock project / Pexels",
    title: "NHS employers put forward Agenda for Change pay structure reform offer",
    excerpt:
      "The offer would change pay points in bands 1 to 7, backdated to 1 April 2026 if agreed, while unions consult their members.",
    date: "2026-12-09",
    sourceName: "NHS Employers",
    sourceUrl:
      "https://www.nhsemployers.org/articles/agenda-change-pay-structure-reform-offer-england",
    sourceDate: "8 December 2026",
    body: [
      "NHS Employers has published a pay structure reform offer for staff on Agenda for Change terms in England. The offer follows negotiations that began in March 2026 through the NHS Staff Council, and it is now being put to trade unions, which will consult their members before the Staff Council reports back.",
      "The offer deals with the structure of Agenda for Change pay, rather than the headline pay award for 2027/28, which is a separate matter. If the offer is agreed, the first phase would be backdated to 1 April 2026. Not every issue raised in the negotiations is addressed in this offer, and the unions will consider what it means for their members.",
      "For staff in bands 1 and 2, the offer links pay to the Real Living Wage benchmark. From 1 April 2027, a further payment would take the 2027/28 salary for those bands to £26,717. In band 3, the entry point would rise, and the top of the band would rise to create a £900 difference between the top of band 3 and the entry point of band 4. The entry point of band 4 would also rise.",
      "There are changes in bands 5 to 7 as well. In band 5, the intermediate point would rise by 0.5% and the top of the band by 1.5%. In band 6, the entry point would rise by 1.5%, the intermediate point by 0.5% and the top by 1.5%. In band 7, the entry point would rise by 1.5%, the intermediate point by 0.5% and the top by 0.4%, and the gap between the top of band 7 and the entry point of band 8a would increase to 2.3%.",
      "For people considering an NHS career, or already working in the NHS, the offer is a reminder to check the pay band for a role carefully, and to read the full listing before applying. Pay is only part of the picture — working patterns, location and the team matter too — but a clearer pay structure makes it easier to see how a role could develop. We will update this story when the unions have consulted their members and the NHS Staff Council has reported back.",
    ],
  },
  {
    slug: "alstom-1-7bn-rail-deal-derby-120-jobs",
    category: "Business",
    image: "https://images.pexels.com/photos/33968153/pexels-photo-33968153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "A train at a platform in a British railway station",
    imageCredit: "Mike Norris / Pexels",
    title: "Alstom's £1.7bn rail deal brings 120 new jobs to Derby",
    excerpt:
      "Alstom will build 149 new trains for Great British Railways at its Litchurch Lane site, creating 120 jobs in Derby.",
    date: "2026-12-09",
    sourceName: "BBC News",
    sourceUrl: "https://www.bbc.com/news/articles/c3vg2kq44gx1o",
    sourceDate: "4 December 2026",
    body: [
      "Alstom has been chosen to build 149 new trains for Great British Railways in a £1.7 billion deal, creating 120 new jobs at its Litchurch Lane site in Derby. The announcement was reported by the BBC on 4 December, and the Department for Transport said it was the biggest mainline rolling stock order it had ever placed.",
      "The new fleet will be made up of 67 five-car trains and 82 three-car trains. They will be designed, engineered, manufactured and tested in Derby, and will serve 81 stations in south east London and north Kent for the train operator Southeastern. The deal also includes an eight-year support and service contract.",
      "The jobs are a boost for Derby, which has a long history in railway engineering, and for Alstom's Litchurch Lane site, one of the largest train factories in the UK. The deal comes after a difficult period for the site: in 2024, Alstom won a £370 million contract to build trains for the Elizabeth line in London, less than three months after starting a redundancy consultation that put 1,300 jobs at risk.",
      "Alstom's UK managing director, Rob Whyte, said the company was delighted to be chosen, and the Transport Secretary, Heidi Alexander, described the deal as a historic investment. For people looking for work in Derby and the wider East Midlands, the new roles are worth watching, and they will be joined by opportunities across the supply chain as the trains are built.",
      "If you are interested in manufacturing and engineering roles, keep an eye on the employers involved in the project and on our jobs pages. Large orders like this one can create openings not only on the factory floor, but in engineering, quality, logistics and support roles as well. We will add links to live vacancies in Derby and the East Midlands as they are published.",
    ],
  },
);
