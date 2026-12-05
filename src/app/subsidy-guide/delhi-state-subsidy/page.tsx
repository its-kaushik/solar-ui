import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, CheckCircle, FileText, MessageCircle } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQSection from '@/components/FAQSection';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CTAButton from '@/components/CTAButton';
import { CALLBACK_PROMISE, SCHEMA_IDS, SITE_URL, founder } from '@/lib/site';
import { whatsappHref } from '@/lib/whatsapp';

// Delhi Solar Policy 2026 explainer (Step B, docs/SEO-PLAN.md).
// Every fact on this page comes from two official documents, read in full on 5 Dec 2026:
//  - Delhi Solar Energy Policy 2023 (Second Amendment), gazette notification
//    F. No. DOP-EE/21/2026-EE and REM-POWER DEPARTMENT/6436, dated 17 Sept 2026
//  - Power Department, GNCTD: "2nd Amendment to Delhi Solar Energy Policy, 2023" summary
// Before changing a number, check it against those documents. Do not add the gazette's
// illustrative project costs: they are examples, not prices.

const PATH = '/subsidy-guide/delhi-state-subsidy';
const UPDATED = '2026-12-05';
const UPDATED_LABEL = '5 December 2026';
const GAZETTE_URL =
  'https://solar.delhi.gov.in/public/assets/solar/delhi_solar_energy_policy_2023_second_amendment.pdf';
const SUMMARY_URL = 'https://solar.delhi.gov.in/public/assets/solar/for-more-information.pdf';
const NOTIFICATION = 'F. No. DOP-EE/21/2026-EE and REM-POWER DEPARTMENT/6436, dated 17 September 2026';

const TITLE = 'Delhi Solar Policy 2026: ₹78,000 Subsidy & Free Solar';
const HEADLINE = 'Delhi Solar Policy 2026: The ₹78,000 Subsidy, Free Solar and What Changed';
const DESCRIPTION =
  'What the September 2026 amendment to the Delhi Solar Policy means for your home: ₹26,000 per kW state subsidy up to ₹78,000, free rooftop solar for homes using up to 400 units, GBI ended for new homes. From the official gazette.';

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
  'The Delhi state subsidy for homes is ₹26,000 per kW for the first 3 kW, up to ₹78,000. It comes on top of the central PM Surya Ghar subsidy of up to ₹78,000, so a 3 kW home can get up to ₹1,56,000.',
  'Nothing extra is paid above 3 kW, and the two subsidies together can never be more than the system costs.',
  'Homes that used up to 400 units a month on average in FY 2025-26 can get rooftop solar of up to 3 kW free, through a government-run scheme (the ULA model) that depends on a vendor tender.',
  'The Generation-Based Incentive (GBI) has ended for new home installations. Its value was moved into the bigger upfront subsidy.',
  'Until the government finishes choosing vendors by tender, you can install with any PM Surya Ghar empanelled vendor and get the full ₹26,000 per kW.',
  'The target is 2,20,000 new home installations, first come, first served. The policy runs until 31 March 2030.',
];

const changes = [
  { item: 'Delhi state subsidy for homes', before: '₹10,000 per kW, up to ₹30,000', after: '₹26,000 per kW, up to ₹78,000' },
  { item: 'Generation-Based Incentive (GBI) for new homes', before: 'Paid per unit for 5 years', after: 'Ended; its value moved into the upfront subsidy' },
  { item: 'Free solar for homes using up to 400 units', before: 'Not available', after: 'Up to 3 kW under the ULA model' },
  { item: 'Housing society common areas', before: '₹2,000 per kW', after: '₹11,000 per kW' },
  { item: 'Policy valid until', before: 'Three years from notification', after: '31 March 2030' },
];

const tiers = [
  {
    usage: '0–200 units',
    support: 'Free rooftop solar up to 3 kW*',
    benefit:
      '100% electricity subsidy on eligible net consumption, plus a 50% energy-saving incentive, plus payment for surplus solar exported to the DISCOM.',
  },
  {
    usage: '201–400 units',
    support: 'Free rooftop solar up to 3 kW*',
    benefit:
      'The existing electricity subsidy of up to ₹800 a month continues, and solar can bring the net bill down substantially, potentially to zero.',
  },
  {
    usage: 'Above 400 units',
    support: 'Capital subsidy up to ₹78,000',
    benefit:
      'Lower installation cost and lasting bill savings through net metering. The electricity subsidy does not apply above 400 units a month.',
  },
  {
    usage: 'Housing societies (common areas)',
    support: '₹18,000/kW central + ₹11,000/kW Delhi',
    benefit: 'Lower cost for lifts, pumps and common lighting. Group or virtual net metering where permitted.',
  },
];

const subsidyExamples = [
  { size: '1 kW', central: '₹30,000', state: '₹26,000', total: '₹56,000' },
  { size: '2 kW', central: '₹60,000', state: '₹52,000', total: '₹1,12,000' },
  { size: '3 kW', central: '₹78,000', state: '₹78,000', total: '₹1,56,000' },
  { size: '5 kW or 10 kW', central: '₹78,000', state: '₹78,000', total: '₹1,56,000' },
];

const routes = [
  {
    name: 'Through the PM Surya Ghar portal, with an empanelled vendor',
    status: 'Open now',
    points: [
      'You choose any PM Surya Ghar empanelled vendor, such as us, and any system size.',
      'You pay the vendor. The central subsidy is credited to your bank account after net metering.',
      'The Delhi state subsidy is paid to you by Direct Benefit Transfer (DBT), using your PM Surya Ghar portal details.',
      'Until the government tender is complete, the state subsidy is a flat ₹26,000 per kW.',
    ],
  },
  {
    name: 'DISCOM Trusteeship model',
    status: 'Starts after the government tender',
    points: [
      'Vendors are empanelled through a tender run by IPGCL (or another agency named by the Power Department).',
      'The state subsidy is paid to the vendor, and you pay the balance.',
      'The state subsidy is the lower of ₹26,000 per kW or the tendered cost minus the central subsidy.',
    ],
  },
  {
    name: 'ULA (Utility-Led Aggregation) model: the free solar route',
    status: 'Starts after the government tender',
    points: [
      'Up to 3 kW. Homes averaging up to 400 units a month in FY 2025-26 get the system free; others pay at most ₹5,000 per kW.',
      'Both subsidies go to the vendor, who is chosen through the tender, not by you.',
      'The Power Department owns the system for its first five years, while you use the power; then it becomes yours.',
      'The first phase covers up to 1.10 lakh homes by 28 February 2027, subject to technical feasibility.',
    ],
  },
];

const faqs = [
  {
    q: 'How much is the Delhi solar subsidy in 2026?',
    a: 'For homes, the Delhi state subsidy is ₹26,000 per kW for the first 3 kW, up to ₹78,000. Together with the central PM Surya Ghar subsidy of up to ₹78,000, a 3 kW home system in Delhi can get up to ₹1,56,000. Nothing extra is paid above 3 kW, and total subsidy can never exceed the cost of the system.',
  },
  {
    q: 'Who gets free rooftop solar in Delhi?',
    a: 'Residential consumers whose average monthly consumption in FY 2025-26 was up to 400 units can get a rooftop system of up to 3 kW free, under the ULA model. It depends on technical feasibility, the programme’s capacity and approvals, and it starts once the government has chosen vendors by tender. The first phase covers up to 1.10 lakh homes by 28 February 2027.',
  },
  {
    q: 'Does the 400-unit limit count the solar power I use?',
    a: 'Yes. The policy uses gross consumption: everything your home uses, including the solar power you consume yourself. Installing solar therefore does not move you into a lower consumption tier.',
  },
  {
    q: 'Do new solar homes in Delhi still get GBI?',
    a: 'No. The September 2026 amendment discontinued the Generation-Based Incentive for new home installations and moved its value into the upfront state subsidy. Homes that installed before the amendment keep receiving GBI, and commercial and industrial consumers remain eligible.',
  },
  {
    q: 'Do I get the Delhi subsidy on a 5 kW or 10 kW system?',
    a: 'Yes, but only on the first 3 kW: up to ₹78,000 from Delhi and up to ₹78,000 from the central scheme, the same as a 3 kW system. Systems above 3 kW are installed outside the ULA and Trusteeship models, through a registered vendor.',
  },
  {
    q: 'When will I receive the Delhi state subsidy?',
    a: 'If you apply through the PM Surya Ghar portal, the state subsidy is paid to you by Direct Benefit Transfer, using your portal details. The amendment does not publish a fixed timeline for this payment. We follow up on your application until it is paid.',
  },
  {
    q: 'I already have solar. Can I get the new subsidy if I add panels?',
    a: 'Only for the added capacity, and only up to a total of 3 kW. For example, a home with a 2 kW system can get the Delhi subsidy on one more kW.',
  },
  {
    q: 'Do I need DCR panels to get the subsidy?',
    a: 'Yes. Under PM Surya Ghar, installations claiming central subsidy must use DCR panels: Indian-made modules with Indian-made cells. The Delhi policy states that non-DCR modules make the installation ineligible for central assistance.',
  },
];

export default function DelhiStateSubsidyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: HEADLINE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    mainEntityOfPage: `${SITE_URL}${PATH}`,
    datePublished: '2026-03-16',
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
    about: { '@type': 'Legislation', name: 'Delhi Solar Energy Policy 2023 (Second Amendment)', url: GAZETTE_URL },
    citation: [GAZETTE_URL, SUMMARY_URL],
  };

  const whatsappLink = whatsappHref(
    "Hi, I'm in Delhi and want to know which solar subsidy route suits my home. My monthly units are about: "
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Subsidy Guide', href: '/subsidy-guide' }, { label: 'Delhi Solar Policy 2026' }]} />
          <h1 className="font-heading text-2xl font-bold text-text-inverse sm:text-3xl lg:text-4xl">{HEADLINE}</h1>
          <p className="mt-3 text-base text-gray-300 sm:text-lg">
            What the September 2026 amendment to the Delhi Solar Energy Policy means for your home, explained from
            the official gazette.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-300">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              Updated {UPDATED_LABEL}
            </span>
            <Link href="/about#founder" className="inline-flex items-center gap-3 text-gray-200 hover:text-white">
              <Image
                src={founder.photo}
                alt={founder.name}
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span>
                By <span className="font-semibold text-white">{founder.name}</span>, {founder.role}
              </span>
            </Link>
          </div>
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
          <p className="mt-5 text-xs text-text-light">
            Source: Delhi Solar Energy Policy 2023 (Second Amendment), notification {NOTIFICATION}.
          </p>
        </div>
      </SectionWrapper>

      {/* What changed */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading
          title="What Changed on 17 September 2026"
          subtitle="The Second Amendment to the Delhi Solar Energy Policy 2023, notified by the Power Department."
        />
        <div className="mx-auto max-w-3xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 pr-4 font-heading font-bold text-text" scope="col">
                  For homes in Delhi
                </th>
                <th className="py-3 pr-4 font-heading font-bold text-text" scope="col">
                  Before
                </th>
                <th className="py-3 font-heading font-bold text-text" scope="col">
                  Now
                </th>
              </tr>
            </thead>
            <tbody>
              {changes.map((row) => (
                <tr key={row.item} className="border-b border-gray-100 align-top">
                  <th className="py-3 pr-4 font-medium text-text" scope="row">
                    {row.item}
                  </th>
                  <td className="py-3 pr-4 text-text-light">{row.before}</td>
                  <td className="py-3 font-semibold text-primary">{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionWrapper>

      {/* By consumption */}
      <SectionWrapper>
        <SectionHeading
          title="What You Get, by Monthly Electricity Use"
          subtitle="Based on your average monthly gross consumption in FY 2025-26 (April 2025 to March 2026)."
        />
        <div className="mx-auto max-w-4xl overflow-x-auto rounded-2xl bg-bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-4 font-heading font-bold text-text" scope="col">
                  Monthly use
                </th>
                <th className="p-4 font-heading font-bold text-text" scope="col">
                  Solar support
                </th>
                <th className="p-4 font-heading font-bold text-text" scope="col">
                  What it means for you
                </th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((tier) => (
                <tr key={tier.usage} className="border-b border-gray-100 align-top last:border-0">
                  <th className="p-4 font-medium text-text" scope="row">
                    {tier.usage}
                  </th>
                  <td className="p-4 font-semibold text-primary">{tier.support}</td>
                  <td className="p-4 text-text-light">{tier.benefit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mx-auto mt-4 max-w-4xl space-y-2 text-xs text-text-light">
          <p>
            * Free installation is subject to scheme eligibility, technical feasibility, availability under the
            programme and approvals.
          </p>
          <p>
            Gross consumption counts all the electricity your home uses, including solar power you use yourself, so
            installing solar does not move you into a lower tier.
          </p>
        </div>
      </SectionWrapper>

      {/* How the subsidy is calculated */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading
          title="How the ₹78,000 Delhi Subsidy Is Calculated"
          subtitle="₹26,000 per kW for the first 3 kW, never more than the system costs after the central subsidy."
        />
        <div className="mx-auto max-w-3xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 pr-4 font-heading font-bold text-text" scope="col">
                    Home system
                  </th>
                  <th className="py-3 pr-4 font-heading font-bold text-text" scope="col">
                    Central (PM Surya Ghar)
                  </th>
                  <th className="py-3 pr-4 font-heading font-bold text-text" scope="col">
                    Delhi state
                  </th>
                  <th className="py-3 font-heading font-bold text-text" scope="col">
                    Total, up to
                  </th>
                </tr>
              </thead>
              <tbody>
                {subsidyExamples.map((row) => (
                  <tr key={row.size} className="border-b border-gray-100">
                    <th className="py-3 pr-4 font-medium text-text" scope="row">
                      {row.size}
                    </th>
                    <td className="py-3 pr-4 text-text-light">{row.central}</td>
                    <td className="py-3 pr-4 text-text-light">{row.state}</td>
                    <td className="py-3 font-semibold text-primary">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-6 space-y-2 text-sm text-text-light sm:text-base">
            <li>
              <span className="font-semibold text-text">The cap:</span> the Delhi subsidy is the lower of ₹26,000 × kW
              or the system cost minus the central subsidy, up to ₹78,000. Total subsidy can never exceed the cost.
            </li>
            <li>
              <span className="font-semibold text-text">Adding to an existing system:</span> the subsidy applies only
              to the added capacity, up to a total of 3 kW.
            </li>
            <li>
              <span className="font-semibold text-text">Who qualifies:</span> residential consumers of BSES Rajdhani,
              BSES Yamuna, Tata Power-DDL (TPDDL) and NDMC, subject to technical feasibility. Haryana homes, including
              Faridabad and Gurgaon, get the central subsidy only.
            </li>
            <li>
              <span className="font-semibold text-text">Panels:</span> PM Surya Ghar requires DCR panels (Indian
              modules with Indian cells); non-DCR panels make the installation ineligible for central subsidy.
            </li>
          </ul>
        </div>
      </SectionWrapper>

      {/* Three routes */}
      <SectionWrapper>
        <SectionHeading
          title="Three Ways to Install Under the New Policy"
          subtitle="The routes run side by side. The vendors in the tender-based routes are chosen from PM Surya Ghar empanelled vendors."
        />
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {routes.map((route) => (
            <div key={route.name} className="flex flex-col rounded-2xl bg-bg-white p-6 shadow-sm">
              <span
                className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${
                  route.status === 'Open now' ? 'bg-accent/10 text-accent' : 'bg-secondary/15 text-text'
                }`}
              >
                {route.status}
              </span>
              <h3 className="mt-3 font-heading text-base font-bold text-text">{route.name}</h3>
              <ul className="mt-3 space-y-2 text-sm text-text-light">
                {route.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-text-light">
          When we updated this page ({UPDATED_LABEL}), we could not find an official notice that the tender vendors
          have been empanelled or that registration for the free route has opened. Check the{' '}
          <a
            href="https://solar.delhi.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:text-primary-light"
          >
            Delhi Solar Portal
          </a>{' '}
          for the latest.
        </p>
      </SectionWrapper>

      {/* Install now or wait */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading title="Should You Install Now or Wait?" subtitle="Our honest answer depends on your bill." />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-bg p-6">
            <h3 className="font-heading text-lg font-bold text-text">You use more than 400 units a month</h3>
            <p className="mt-1 text-sm font-semibold text-accent">Installing now makes sense</p>
            <ul className="mt-3 space-y-2 text-sm text-text-light">
              <li>The free route is not for you, so waiting doesn&apos;t save you money.</li>
              <li>
                Until the tender is complete, the state subsidy is a flat ₹26,000 per kW. After it, the subsidy is
                capped by the cost the tender discovers.
              </li>
              <li>The 2,20,000 installations are first come, first served.</li>
              <li>Larger homes needing more than 3 kW install outside the tender routes anyway.</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-bg p-6">
            <h3 className="font-heading text-lg font-bold text-text">You use up to 400 units a month</h3>
            <p className="mt-1 text-sm font-semibold text-primary">The free route may suit you, if you can wait</p>
            <ul className="mt-3 space-y-2 text-sm text-text-light">
              <li>A system of up to 3 kW may be installed free once the ULA scheme opens.</li>
              <li>
                In return, the vendor is assigned through the tender, the government owns the system for five
                years, and installation depends on feasibility and the programme&apos;s capacity.
              </li>
              <li>
                If you want solar sooner, a vendor of your choice, or more than 3 kW, you can install now with full
                central and state subsidy.
              </li>
            </ul>
          </div>
        </div>
        <div
          data-track-location="delhi_policy_decision"
          className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-center"
        >
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#1da851]"
          >
            <MessageCircle className="h-5 w-5" />
            Send us your bill on WhatsApp
          </a>
          <CTAButton text="Book a free site survey" href="/contact?city=delhi#form" variant="outline" />
        </div>
        <p className="mt-3 text-center text-sm text-text-light">
          We&apos;ll tell you which route suits you, even if it isn&apos;t us. {CALLBACK_PROMISE}
        </p>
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
              <a
                href={GAZETTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:text-primary-light"
              >
                Delhi Solar Energy Policy 2023 (Second Amendment)
              </a>
              , Delhi Gazette, notification {NOTIFICATION}: clauses 4.4.1 (GBI), 4.4.2 (capital subsidy), the ULA and
              DISCOM Trusteeship models, and 5.8 (DCR).
            </li>
            <li>
              <a
                href={SUMMARY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:text-primary-light"
              >
                2nd Amendment to Delhi Solar Energy Policy, 2023
              </a>
              , Power Department, GNCTD: the consumption tiers and how installation works.
            </li>
          </ul>
          <p className="mt-3 text-xs text-text-light">
            Policies change. We update this page when they do, but the official documents are the final word.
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
              { label: 'How to Apply', href: '/subsidy-guide/how-to-apply' },
              { label: 'Solar prices in Delhi', href: '/pricing#delhi' },
              { label: 'Rooftop solar in Delhi', href: '/service-areas/delhi' },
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
