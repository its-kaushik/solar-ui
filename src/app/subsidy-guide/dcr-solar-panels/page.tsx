import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, FileText, MessageCircle, ShieldCheck } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQSection from '@/components/FAQSection';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import GuideByline from '@/components/GuideByline';
import { CALLBACK_PROMISE, SCHEMA_IDS, SITE_URL, founder } from '@/lib/site';
import { whatsappHref } from '@/lib/whatsapp';

// DCR / ALMM List-II explainer (Step C, docs/SEO-PLAN.md). Facts and their sources:
//  - DCR for PM Surya Ghar subsidy: Delhi Solar Energy Policy 2023 (Second Amendment), clause 5.8
//  - 31 Dec 2026 List-II window: PIB release 18 Jul 2026 (PRID 2286144), MNRE O.M. No.
//    283/53/2026-GRID SOLAR dated 18.07.2026; copy in docs/sources/
//  - "From January 2027, every system we install for net metering uses DCR / List-II panels":
//    confirmed by the founder, 5 Dec 2026.
// Not verified, so not on this page: the PM Surya Ghar "Give It Up" exemption.
// Internal rules: no panel price comparisons here, and nothing about Haryana panel mixes.

const PATH = '/subsidy-guide/dcr-solar-panels';
const UPDATED = '2026-12-05';
const UPDATED_LABEL = '5 December 2026';
const GAZETTE_URL =
  'https://solar.delhi.gov.in/public/assets/solar/delhi_solar_energy_policy_2023_second_amendment.pdf';
const PIB_URL = 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2286144';
const MNRE_OM = 'O.M. No. 283/53/2026-GRID SOLAR, dated 18 July 2026';

const TITLE = 'DCR Solar Panels & ALMM List-II: What Changes on 31 Dec 2026';
const HEADLINE = 'DCR Solar Panels and ALMM List-II: What Changes on 31 December 2026';
const DESCRIPTION =
  'What DCR solar panels and ALMM List-II mean, why PM Surya Ghar subsidy needs DCR panels, and what the 31 December 2026 deadline for net-metering projects means for homes and businesses in Delhi and Haryana.';

export const metadata: Metadata = {
  title: TITLE,
  alternates: { canonical: PATH },
  description: DESCRIPTION,
  openGraph: {
    title: `${TITLE} — Raytrix Energy`,
    description: DESCRIPTION,
    type: 'article',
    siteName: 'Raytrix Energy',
    locale: 'en_IN',
  },
};

const keyFacts = [
  'DCR (Domestic Content Requirement) panels are solar modules made in India using solar cells made in India.',
  'To get the PM Surya Ghar subsidy, your system must use DCR panels. Non-DCR panels make the installation ineligible.',
  'ALMM is the government’s Approved List of Models and Manufacturers. List-I covers solar modules; List-II covers solar cells.',
  'Net-metering projects have had a limited exemption from ALMM List-II. MNRE has extended it to 31 December 2026, and says there will be no blanket extension.',
  'If you are claiming the subsidy, nothing changes on 31 December: your panels already have to be DCR.',
  'From January 2027, every system we install for net metering uses DCR / List-II panels.',
];

const terms = [
  {
    term: 'DCR (Domestic Content Requirement)',
    meaning: 'Modules made in India, with cells made in India.',
    applies: 'Required to claim the PM Surya Ghar subsidy.',
  },
  {
    term: 'ALMM List-I',
    meaning: 'Solar module models and manufacturers approved by MNRE.',
    applies: 'Government-backed and net-metering projects.',
  },
  {
    term: 'ALMM List-II',
    meaning: 'Solar cell manufacturers approved by MNRE.',
    applies: 'Net-metering projects commissioned after 31 December 2026.',
  },
];

const timeline = [
  {
    date: 'Until 31 May 2026',
    text: 'Net-metering and open-access projects could be commissioned without ALMM List-II cells under an earlier exemption.',
  },
  {
    date: '18 July 2026',
    text: `MNRE extended that limited window to 31 December 2026 (${MNRE_OM}). It also said there is no change in ALMM policy and no blanket extension.`,
  },
  {
    date: '31 December 2026',
    text: 'Last day for net-metering projects to be commissioned under the List-II exemption.',
  },
  {
    date: 'From 1 January 2027',
    text: 'Net-metering projects need modules made with ALMM List-II cells, unless MNRE announces otherwise.',
  },
];

const checks = [
  'Ask your installer for the manufacturer’s DCR certificate, listing the serial numbers of your panels. It is part of the subsidy paperwork, so a genuine installer will have it.',
  'Match the serial numbers on the certificate to the labels on the back of your panels.',
  'Check that the module model is on ALMM List-I and the cell maker is on ALMM List-II. MNRE publishes both lists.',
  'Keep the certificate with your invoice. You may need it for the subsidy and for warranty claims.',
];

const faqs = [
  {
    q: 'What is a DCR solar panel?',
    a: 'DCR stands for Domestic Content Requirement. A DCR solar panel is a module made in India using solar cells that were also made in India. Panels assembled in India from imported cells are not DCR.',
  },
  {
    q: 'Do I need DCR panels to get the PM Surya Ghar subsidy?',
    a: 'Yes. Rooftop installations claiming PM Surya Ghar central financial assistance must use DCR panels, and using non-DCR modules makes the installation ineligible for that assistance.',
  },
  {
    q: 'What is ALMM List-II?',
    a: 'ALMM is the Approved List of Models and Manufacturers kept by the Ministry of New and Renewable Energy (MNRE). List-I covers solar modules and List-II covers solar cells. Net-metering projects commissioned after 31 December 2026 need modules made with List-II cells.',
  },
  {
    q: 'What happens on 31 December 2026?',
    a: `MNRE’s limited exemption from ALMM List-II for net-metering and open-access projects ends. Projects commissioned after that date need List-II cells. MNRE extended the window once, from 31 May 2026, and has said there will be no blanket extension (${MNRE_OM}).`,
  },
  {
    q: 'Does the 31 December deadline affect my home subsidy?',
    a: 'No. If you are claiming PM Surya Ghar subsidy, your panels already have to be DCR, with Indian-made cells. The deadline matters mainly for net-metering systems that are not claiming the subsidy, such as commercial and industrial rooftops.',
  },
  {
    q: 'How can I check that my panels are really DCR?',
    a: 'Ask your installer for the manufacturer’s DCR certificate listing your panels’ serial numbers, and match them to the labels on the panels. The module model should be on ALMM List-I and the cell maker on ALMM List-II.',
  },
  {
    q: 'Do you install DCR panels?',
    a: 'Yes. Every system we install with subsidy uses DCR panels, because the subsidy requires it, and from January 2027 every system we install for net metering uses DCR / List-II panels. Ask us for the DCR certificate for your panels at any time.',
  },
];

export default function DcrSolarPanelsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: HEADLINE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    mainEntityOfPage: `${SITE_URL}${PATH}`,
    datePublished: UPDATED,
    dateModified: UPDATED,
    author: {
      '@type': 'Person',
      '@id': SCHEMA_IDS.founder,
      name: founder.name,
      jobTitle: founder.role,
      url: `${SITE_URL}/about#founder`,
    },
    publisher: { '@id': SCHEMA_IDS.organization },
    inLanguage: 'en-IN',
    citation: [PIB_URL, GAZETTE_URL],
  };

  const whatsappLink = whatsappHref("Hi, I'd like to know about DCR solar panels for my home. My locality is: ");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Subsidy Guide', href: '/subsidy-guide' }, { label: 'DCR Solar Panels' }]} />
          <h1 className="font-heading text-2xl font-bold text-text-inverse sm:text-3xl lg:text-4xl">{HEADLINE}</h1>
          <p className="mt-3 text-base text-gray-300 sm:text-lg">
            Why the subsidy needs Indian-made panels, what ALMM List-II is, and what the year-end deadline means for
            you.
          </p>
          <GuideByline updatedLabel={UPDATED_LABEL} />
        </div>
      </section>

      {/* Key facts */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl rounded-2xl bg-bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-xl font-bold text-text">The short version</h2>
          <ul className="mt-4 space-y-3">
            {keyFacts.map((fact) => (
              <li key={fact} className="flex items-start gap-3 text-sm text-text-light sm:text-base">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* Terms */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading
          title="DCR, ALMM List-I and List-II in Plain Words"
          subtitle="They are separate rules, but all three point to approved, Indian-made solar equipment."
        />
        <div className="mx-auto max-w-4xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 pr-4 font-heading font-bold text-text" scope="col">
                  Term
                </th>
                <th className="py-3 pr-4 font-heading font-bold text-text" scope="col">
                  What it means
                </th>
                <th className="py-3 font-heading font-bold text-text" scope="col">
                  When it matters
                </th>
              </tr>
            </thead>
            <tbody>
              {terms.map((row) => (
                <tr key={row.term} className="border-b border-gray-100 align-top">
                  <th className="py-3 pr-4 font-medium text-text" scope="row">
                    {row.term}
                  </th>
                  <td className="py-3 pr-4 text-text-light">{row.meaning}</td>
                  <td className="py-3 text-text-light">{row.applies}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <SectionWrapper>
        <SectionHeading title="The ALMM List-II Timeline for Net Metering" subtitle="From MNRE's announcement of 18 July 2026." />
        <ol className="mx-auto max-w-3xl space-y-4">
          {timeline.map((step) => (
            <li key={step.date} className="flex flex-col gap-1 rounded-xl bg-bg-white p-4 shadow-sm sm:flex-row sm:gap-4">
              <span className="shrink-0 font-heading text-sm font-bold text-primary sm:w-40">{step.date}</span>
              <span className="text-sm text-text-light">{step.text}</span>
            </li>
          ))}
        </ol>
      </SectionWrapper>

      {/* What it means for you */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading title="What It Means for You" />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-bg p-6">
            <h3 className="font-heading text-lg font-bold text-text">Homes claiming the subsidy</h3>
            <p className="mt-1 text-sm font-semibold text-accent">Nothing changes on 31 December</p>
            <p className="mt-3 text-sm text-text-light">
              PM Surya Ghar already requires DCR panels, with Indian-made cells, whenever you install. That applies in
              Delhi and Haryana alike. Make sure your installer gives you the DCR certificate.
            </p>
          </div>
          <div className="rounded-2xl bg-bg p-6">
            <h3 className="font-heading text-lg font-bold text-text">Net metering without the subsidy</h3>
            <p className="mt-1 text-sm font-semibold text-primary">List-II cells from January 2027</p>
            <p className="mt-3 text-sm text-text-light">
              Businesses, factories, and anyone on net metering without the subsidy: a system commissioned after 31
              December 2026 needs modules made with ALMM List-II cells. Plan your panel choice with your installer
              before you order.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl bg-accent/5 p-6">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
          <p className="text-sm text-text sm:text-base">
            <span className="font-semibold">Our commitment:</span> every system we install with subsidy uses DCR
            panels, and from January 2027 every system we install for net metering uses DCR / List-II panels. Ask us
            for the DCR certificate for your panels at any time.
          </p>
        </div>
      </SectionWrapper>

      {/* How to check */}
      <SectionWrapper>
        <SectionHeading title="How to Check Your Panels Are DCR" />
        <ol className="mx-auto max-w-2xl space-y-3">
          {checks.map((check, i) => (
            <li key={check} className="flex items-start gap-3 rounded-xl bg-bg-white p-4 shadow-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-text-inverse">
                {i + 1}
              </span>
              <span className="text-sm text-text">{check}</span>
            </li>
          ))}
        </ol>
        <div data-track-location="dcr_explainer" className="mt-8 text-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#1da851]"
          >
            <MessageCircle className="h-5 w-5" />
            Ask us about DCR panels
          </a>
          <p className="mt-3 text-sm text-text-light">{CALLBACK_PROMISE}</p>
        </div>
      </SectionWrapper>

      <FAQSection faqs={faqs} />

      {/* Sources */}
      <SectionWrapper className="bg-bg-white">
        <div className="mx-auto max-w-3xl rounded-2xl bg-bg p-6">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-text">
            <FileText className="h-5 w-5 text-primary" />
            Official sources
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-text-light">
            <li>
              <a href={PIB_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:text-primary-light">
                &ldquo;No Change in ALMM Policy; Centre Provides Extended Relief Window for Select Solar Projects up to
                December 2026&rdquo;
              </a>
              , Press Information Bureau, 18 July 2026, on MNRE {MNRE_OM}.
            </li>
            <li>
              <a href={GAZETTE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:text-primary-light">
                Delhi Solar Energy Policy 2023 (Second Amendment)
              </a>
              , clause 5.8: DCR requirement for PM Surya Ghar central financial assistance.
            </li>
          </ul>
          <p className="mt-3 text-xs text-text-light">
            Rules change. We update this page when they do, but the official documents are the final word.
          </p>
        </div>
      </SectionWrapper>

      {/* Related */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-text-light">Also read:</p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4">
            {[
              { label: 'PM Surya Ghar Yojana', href: '/subsidy-guide/pm-surya-ghar' },
              { label: 'Delhi Solar Policy 2026', href: '/subsidy-guide/delhi-state-subsidy' },
              { label: 'How to Apply', href: '/subsidy-guide/how-to-apply' },
              { label: 'Solar prices', href: '/pricing' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
              >
                {link.label} <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
