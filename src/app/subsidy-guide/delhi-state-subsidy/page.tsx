import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Gift } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQSection from '@/components/FAQSection';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CTAButton from '@/components/CTAButton';

export const metadata: Metadata = {
  title: 'Delhi State Solar Subsidy (2026): Up to ₹78,000',
  alternates: { canonical: '/subsidy-guide/delhi-state-subsidy' },
  description:
    'Delhi state solar subsidy for homes: ₹26,000 per kW up to 3 kW (up to ₹78,000), on top of the central ₹78,000. GBI has ended for new home installations. Updated for the September 2026 policy amendment.',
  openGraph: {
    title: 'Delhi State Solar Subsidy (2026) — Raytrix Energy',
    description:
      'Delhi state solar subsidy for homes: ₹26,000 per kW up to 3 kW (up to ₹78,000), on top of the central ₹78,000. GBI has ended for new home installations.',
    type: 'website',
    siteName: 'Raytrix Energy',
    locale: 'en_IN',
  },
};

const otherBenefits = [
  { title: 'Free Bi-Directional Meter', description: 'Your Delhi DISCOM (BSES, TPDDL or NDMC) provides a free net meter for systems up to 10 KW.' },
  { title: '100% Charge Exemptions', description: 'Full exemption from wheeling charge, banking charge, and cross-subsidy surcharge for systems commissioned before March 2027.' },
  { title: 'Net Metering Fees Waived', description: 'Application and processing fees for net metering are waived under the Delhi Solar Policy.' },
  { title: 'No Electrical Inspection', description: 'Solar plants up to 500 KVA are exempt from electrical inspection requirements.' },
  { title: 'Accelerated Depreciation', description: '40% accelerated depreciation benefit for commercial and industrial consumers.' },
];

export default function DelhiStateSubsidyPage() {
  return (
    <>
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Subsidy Guide', href: '/subsidy-guide' }, { label: 'Delhi State Subsidy' }]} />
          <p className="text-sm font-semibold uppercase tracking-wider text-secondary">Delhi Government</p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-text-inverse sm:text-4xl">
            Delhi State Solar Subsidy
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">
            Additional subsidies and incentives from the Delhi state government — on top of the central subsidy.
          </p>
        </div>
      </section>

      {/* State Capital Subsidy */}
      <SectionWrapper>
        <SectionHeading title="Delhi State Capital Subsidy" />
        <div className="mx-auto max-w-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 pr-4 font-heading font-bold text-text">Benefit</th>
                  <th className="py-3 font-heading font-bold text-text">Details</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4 font-medium text-text">2 KW system</td>
                  <td className="py-3 text-text-light">Rs 52,000</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4 font-medium text-text">3 KW system and above</td>
                  <td className="py-3 text-text-light">Rs 78,000 (matches the central subsidy)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-text">Maximum State Subsidy</td>
                  <td className="py-3 font-semibold text-primary">Up to Rs 78,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-text-light">
            ₹26,000 per kW up to 3 kW, under the Delhi Solar Energy Policy 2023 (Second Amendment), notified on 17 September 2026. Nothing extra above 3 kW, and total central + state subsidy can never exceed the system cost. Available to residential consumers of every Delhi DISCOM — BSES Rajdhani, BSES Yamuna, Tata Power-DDL (TPDDL) and NDMC — and stackable with the central PM Surya Ghar subsidy.
          </p>
        </div>
      </SectionWrapper>

      {/* Combined subsidy example */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading title="Combined Subsidy Example: 3KW System" />
        <div className="mx-auto max-w-2xl">
          <div className="rounded-2xl bg-bg p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <span className="text-sm text-text">Central Subsidy (PM Surya Ghar)</span>
                <span className="font-semibold text-text">Rs 78,000</span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <span className="text-sm text-text">Delhi State Subsidy</span>
                <span className="font-semibold text-text">Up to Rs 78,000</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-heading font-bold text-text">Total Subsidy</span>
                <span className="font-heading text-xl font-bold text-primary">Up to Rs 1,56,000</span>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* GBI — discontinued for new homes (Second Amendment, clause 4.4.1) */}
      <SectionWrapper>
        <SectionHeading
          title="What Happened to the Generation-Based Incentive (GBI)?"
          subtitle="It ended for new home installations in September 2026."
        />
        <div className="mx-auto max-w-2xl space-y-3 text-sm leading-relaxed text-text-light sm:text-base">
          <p>
            Delhi used to pay homes ₹2–3 for every unit of solar power generated, for five years. The Delhi Solar
            Energy Policy 2023 (Second Amendment), notified on 17 September 2026, <span className="font-semibold text-text">discontinued GBI for new domestic installations</span> and moved its value upfront into the larger state capital subsidy of up to ₹78,000.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Homes that installed before the amendment keep receiving GBI as before.</li>
            <li>Commercial and industrial consumers remain eligible for GBI for five years.</li>
            <li>New housing society installations also get the value upfront, as capital subsidy, instead of GBI.</li>
          </ul>
          <p className="text-xs">
            Source:{' '}
            <a
              href="https://solar.delhi.gov.in/public/assets/solar/delhi_solar_energy_policy_2023_second_amendment.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:text-primary-light"
            >
              Delhi Solar Energy Policy 2023 (Second Amendment), clause 4.4.1
            </a>
            , Department of Power, GNCTD.
          </p>
        </div>
      </SectionWrapper>

      {/* Other Delhi Benefits */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading
          title="Other Delhi Solar Benefits"
          subtitle="Beyond the subsidy, Delhi offers several additional advantages."
        />
        <div className="mx-auto max-w-2xl space-y-3">
          {otherBenefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-3 rounded-xl bg-bg p-4">
              <Gift className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" />
              <div>
                <h3 className="text-sm font-semibold text-text">{benefit.title}</h3>
                <p className="mt-0.5 text-sm text-text-light">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <FAQSection
        faqs={[
          {
            q: 'Who is eligible for Delhi state solar subsidy?',
            a: 'Residential consumers with a valid Delhi electricity connection (BSES Rajdhani, BSES Yamuna, TPDDL or NDMC) are eligible. The system must be on-grid with net metering. Both new and existing homes qualify.',
          },
          {
            q: 'Can I get both central and Delhi state subsidy?',
            a: 'Yes. The PM Surya Ghar (central) and Delhi state subsidy are separate schemes and can be combined. For a 3KW system, you can get up to Rs 78,000 + Rs 78,000 = Rs 1,56,000 total.',
          },
          {
            q: 'Do new solar homes in Delhi still get GBI?',
            a: 'No. The September 2026 policy amendment discontinued the Generation-Based Incentive for new home installations and moved its value into the state capital subsidy of up to ₹78,000. Homes that installed earlier keep receiving GBI, and commercial and industrial consumers remain eligible.',
          },
          {
            q: 'How long does Delhi state subsidy disbursement take?',
            a: 'After system commissioning and net meter installation, the state subsidy is typically disbursed within 2–3 months via bank transfer. We follow up with the DISCOM on your behalf.',
          },
        ]}
      />

      {/* Related */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-text-light">Also read:</p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-4">
            <Link href="/subsidy-guide/pm-surya-ghar" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light">
              PM Surya Ghar Yojana <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/subsidy-guide/how-to-apply" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light">
              How to Apply <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-bg-white">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-text sm:text-3xl">
            Maximize Your Subsidies
          </h2>
          <p className="mt-2 text-text-light">Let us help you claim every rupee you&apos;re entitled to.</p>
          <div className="mt-6">
            <CTAButton text="Get Free Consultation" href="/contact" />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
