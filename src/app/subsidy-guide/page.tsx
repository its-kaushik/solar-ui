import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, IndianRupee, Building, Zap } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQSection from '@/components/FAQSection';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CTAButton from '@/components/CTAButton';

export const metadata: Metadata = {
  title: 'Solar Subsidy Guide — Delhi',
  alternates: { canonical: '/subsidy-guide' },
  description:
    'Complete guide to solar panel subsidies in Delhi: PM Surya Ghar Yojana (up to ₹78,000) plus the Delhi state subsidy (up to ₹78,000), up to ₹1,56,000 for a 3 kW home. Updated for the September 2026 policy amendment.',
  openGraph: {
    title: 'Solar Subsidy Guide — Delhi — Raytrix Energy',
    description:
      'PM Surya Ghar (up to ₹78,000) plus the Delhi state subsidy (up to ₹78,000): up to ₹1,56,000 for a 3 kW home in Delhi.',
    type: 'website',
    siteName: 'Raytrix Energy',
    locale: 'en_IN',
  },
};

const subsidyCards = [
  {
    icon: IndianRupee,
    title: 'PM Surya Ghar Muft Bijli Yojana',
    subtitle: 'Central Government',
    amount: 'Up to Rs 78,000',
    description: 'Subsidy for residential rooftop solar. 1KW = Rs 30K, 2KW = Rs 60K, 3KW+ = Rs 78K.',
    href: '/subsidy-guide/pm-surya-ghar',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Building,
    title: 'Delhi State Subsidy',
    subtitle: 'Delhi Government',
    amount: 'Up to Rs 78,000',
    description: 'Delhi Solar Policy 2026: ₹26,000 per kW up to ₹78,000 for homes, and free solar up to 3 kW for homes using up to 400 units.',
    href: '/subsidy-guide/delhi-state-subsidy',
    color: 'bg-secondary/10 text-secondary',
  },
  {
    icon: Zap,
    title: 'DCR Panels & ALMM List-II',
    subtitle: 'Central Government (MNRE)',
    amount: 'Deadline: 31 Dec 2026',
    description: 'Why the subsidy needs Indian-made DCR panels, and what the year-end ALMM List-II deadline means for net metering.',
    href: '/subsidy-guide/dcr-solar-panels',
    color: 'bg-accent/10 text-accent',
  },
];

export default function SubsidyGuidePage() {
  return (
    <>
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Subsidy Guide' }]} />
          <h1 className="font-heading text-3xl font-bold text-text-inverse sm:text-4xl">
            Solar Subsidy Guide — Delhi
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">
            Everything you need to know about government subsidies and incentives for rooftop solar in Delhi.
          </p>
        </div>
      </section>

      {/* Combined total */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl rounded-2xl bg-bg-white p-6 text-center shadow-lg sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-text-light">
            Total Available Subsidy for 3KW Residential System
          </p>
          <p className="mt-2 font-heading text-4xl font-bold text-primary sm:text-5xl">
            Up to Rs 1,56,000
          </p>
          <p className="mt-2 text-sm text-text-light">
            Central (Rs 78,000) + Delhi State (up to Rs 78,000) — disbursed directly to your bank account
          </p>
        </div>
      </SectionWrapper>

      {/* Subsidy cards */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading title="Available Subsidies & Incentives" />
        <div className="grid gap-6 lg:grid-cols-3">
          {subsidyCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-2xl bg-bg p-6 transition-all hover:shadow-md hover:-translate-y-1"
            >
              <div className={`mb-4 inline-flex rounded-xl p-3 ${card.color}`}>
                <card.icon className="h-6 w-6" />
              </div>
              <p className="text-xs font-medium uppercase tracking-wider text-text-light">{card.subtitle}</p>
              <h3 className="mt-1 font-heading text-lg font-bold text-text">{card.title}</h3>
              <p className="mt-1 font-heading text-xl font-bold text-primary">{card.amount}</p>
              <p className="mt-2 text-sm text-text-light">{card.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      {/* How to apply teaser */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl rounded-2xl bg-accent/5 border border-accent/20 p-6 text-center sm:p-8">
          <h2 className="font-heading text-xl font-bold text-text sm:text-2xl">
            We Handle the Entire Subsidy Process
          </h2>
          <p className="mt-2 text-sm text-text-light sm:text-base">
            Don&apos;t worry about paperwork. From the DISCOM net-metering application (BSES, TPDDL, NDMC or DHBVN) to the PM Surya Ghar application
            to subsidy disbursement — we take care of everything on your behalf.
          </p>
          <div className="mt-4">
            <Link
              href="/subsidy-guide/how-to-apply"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
            >
              See How the Process Works
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <FAQSection
        faqs={[
          {
            q: 'How much subsidy can I get for solar panels in Delhi?',
            a: 'You can get up to Rs 1,56,000 in combined subsidies for a 3KW residential system — Rs 78,000 from the central government (PM Surya Ghar) and a matching Rs 78,000 from the Delhi government.',
          },
          {
            q: 'Who is eligible for solar subsidy in Delhi?',
            a: 'Residential consumers with a valid Delhi electricity connection (BSES Rajdhani, BSES Yamuna, TPDDL or NDMC) are eligible for both central and state subsidies. In Haryana (DHBVN or UHBVN), eligible homes get the central subsidy. The system must be grid-connected with net metering — on-grid or hybrid.',
          },
          {
            q: 'Do I need to apply for subsidy myself?',
            a: 'No. We handle the entire subsidy application process on your behalf — from the DISCOM net-metering application and PM Surya Ghar portal submission to net metering and subsidy disbursement.',
          },
          {
            q: 'How long does it take to get the subsidy money?',
            a: 'The central PM Surya Ghar subsidy is usually credited to your bank account about 45 days after commissioning and net metering. The Delhi state subsidy is paid by Direct Benefit Transfer; the September 2026 amendment does not publish a fixed timeline for it. We follow up with all agencies until both are paid.',
          },
        ]}
      />

      {/* CTA */}
      <SectionWrapper className="bg-bg-white">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-text sm:text-3xl">
            Ready to Claim Your Subsidy?
          </h2>
          <p className="mt-2 text-text-light">
            Contact us for a free consultation. We&apos;ll tell you exactly how much subsidy you can get.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <CTAButton text="Get Free Consultation" href="/contact" />
            <CTAButton text="Calculate Your Savings" href="/solar-calculator" variant="outline" />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
