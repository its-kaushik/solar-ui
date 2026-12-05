import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, MessageCircle, Sun, Battery, ShieldCheck, Wallet, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CTAButton from '@/components/CTAButton';
import FAQSection from '@/components/FAQSection';
import {
  PRICE_DATE_LABEL,
  PRICE_VALID_FROM,
  PRICE_VALID_UNTIL,
  includedInEveryPrice,
  monthlyUnits,
  priceAfterSubsidy,
  pricePackages,
  regionLabels,
  subsidyFor,
  warrantySummary,
  type PricePackage,
  type PriceRegion,
} from '@/data/pricing';
import { formatCurrency } from '@/lib/format';
import { CALLBACK_PROMISE, SCHEMA_IDS, SITE_URL } from '@/lib/site';
import { whatsappHref } from '@/lib/whatsapp';

const TITLE = 'Rooftop Solar Price in Delhi & Haryana (December 2026)';
const DESCRIPTION =
  '3 kW, 5 kW and 10 kW rooftop solar prices in Delhi and Haryana, GST included. 3 kW on-grid in Delhi from ₹1,95,000 — about ₹39,000 after the up to ₹1,56,000 subsidy.';

export const metadata: Metadata = {
  title: TITLE,
  alternates: { canonical: '/pricing' },
  description: DESCRIPTION,
  openGraph: {
    title: `${TITLE} — Raytrix Energy`,
    description: DESCRIPTION,
    type: 'website',
    siteName: 'Raytrix Energy',
    locale: 'en_IN',
  },
};

function quoteMessage(pkg: PricePackage, region: PriceRegion) {
  return `Hi, I'd like a quote for the ${pkg.name} system in ${regionLabels[region].name} (listed at ${formatCurrency(
    pkg.prices[region]
  )}). My locality is: `;
}

function PriceCard({ pkg, region }: { pkg: PricePackage; region: PriceRegion }) {
  const surveyHref =
    region === 'delhi' ? '/contact?city=delhi&type=residential#form' : '/contact?type=residential#form';
  return (
    <div className="flex flex-col rounded-2xl bg-bg-white p-6 shadow-md">
      <div className="flex items-center gap-2">
        {pkg.type === 'hybrid' ? (
          <Battery className="h-5 w-5 text-secondary" />
        ) : (
          <Sun className="h-5 w-5 text-secondary" />
        )}
        <h3 className="font-heading text-lg font-bold text-text">{pkg.name}</h3>
      </div>
      {pkg.battery && <p className="mt-1 text-xs font-semibold text-primary">Includes {pkg.battery}</p>}
      <p className="mt-2 text-sm text-text-light">{pkg.bestFor}</p>
      <p className="mt-1 text-xs text-text-light">Generates about {monthlyUnits(pkg)} units a month</p>

      <dl className="mt-5 space-y-2 border-t border-gray-100 pt-4 text-sm">
        <div className="flex items-baseline justify-between gap-2">
          <dt className="text-text-light">Price (GST incl.)</dt>
          <dd className="font-heading text-xl font-bold text-text">{formatCurrency(pkg.prices[region])}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <dt className="text-text-light">Subsidy, up to</dt>
          <dd className="font-semibold text-accent">− {formatCurrency(subsidyFor(pkg, region))}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-2 rounded-lg bg-secondary/10 px-3 py-2">
          <dt className="font-semibold text-text">Effective cost</dt>
          <dd className="font-heading text-lg font-bold text-primary">
            {formatCurrency(priceAfterSubsidy(pkg, region))}
          </dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-col gap-2" data-track-location={`pricing_${region}`}>
        <a
          href={whatsappHref(quoteMessage(pkg, region))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1da851]"
        >
          <MessageCircle className="h-4 w-4" />
          Get my exact quote on WhatsApp
        </a>
        <Link
          href={surveyHref}
          className="inline-flex h-11 items-center justify-center rounded-xl border border-primary px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-text-inverse"
        >
          Book a free site survey
        </Link>
      </div>
    </div>
  );
}

function RegionSection({ region }: { region: PriceRegion }) {
  const label = regionLabels[region];
  return (
    <SectionWrapper id={region} className={region === 'haryana' ? 'bg-bg-white scroll-mt-20' : 'scroll-mt-20'}>
      <SectionHeading
        title={`Solar Panel Price in ${label.name} — ${PRICE_DATE_LABEL}`}
        subtitle={`For homes on ${label.discoms}. ${label.subsidyLabel}.`}
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pricePackages.map((pkg) => (
          <PriceCard key={pkg.id} pkg={pkg} region={region} />
        ))}
      </div>

      {/* Compact summary table — easy to compare, and easy for search engines to read */}
      <div className="mx-auto mt-10 max-w-3xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="mb-3 text-left font-heading text-base font-bold text-text">
            {label.name} rooftop solar prices at a glance ({PRICE_DATE_LABEL}, GST included)
          </caption>
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-3 pr-4 font-heading font-bold text-text">System</th>
              <th className="py-3 pr-4 font-heading font-bold text-text">Price</th>
              <th className="py-3 pr-4 font-heading font-bold text-text">Subsidy (up to)</th>
              <th className="py-3 font-heading font-bold text-text">After subsidy</th>
            </tr>
          </thead>
          <tbody>
            {pricePackages.map((pkg) => (
              <tr key={pkg.id} className="border-b border-gray-100">
                <td className="py-3 pr-4 font-medium text-text">
                  {pkg.name}
                  {pkg.battery ? ` (${pkg.battery})` : ''}
                </td>
                <td className="py-3 pr-4 text-text-light">{formatCurrency(pkg.prices[region])}</td>
                <td className="py-3 pr-4 text-text-light">{formatCurrency(subsidyFor(pkg, region))}</td>
                <td className="py-3 font-semibold text-primary">{formatCurrency(priceAfterSubsidy(pkg, region))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {region === 'haryana' && (
          <p className="mt-3 text-xs text-text-light">
            Low-income families with a family income of up to ₹3 lakh in Haryana’s Family ID, using under 2,400 units a year and with a sanctioned load of up to 2 kW, may get up to ₹50,000 extra from the Haryana government —
            we check this for you during the survey.
          </p>
        )}
      </div>
    </SectionWrapper>
  );
}

const pricingFaqs = [
  {
    q: 'Are these prices inclusive of GST?',
    a: `Yes. All prices on this page include GST and are current as of ${PRICE_DATE_LABEL}. They are starting prices for a standard rooftop; your exact quote comes after a free site survey.`,
  },
  {
    q: 'Do I pay the full price upfront?',
    a: 'Yes. You pay the full system price at installation. The government subsidy is credited directly to your bank account about 45 days after commissioning and net metering. We can also help you apply for a solar loan to spread the cost.',
  },
  {
    q: 'What is the cost of a 3 kW solar system in Delhi after subsidy?',
    a: 'A 3 kW on-grid system in Delhi is priced from ₹1,95,000 including GST. With the central PM Surya Ghar subsidy and the Delhi state subsidy (up to ₹1,56,000 combined), the effective cost comes to about ₹39,000.',
  },
  {
    q: 'Why is the subsidy the same for 5 kW and 10 kW systems?',
    a: 'Residential subsidies are calculated on the first 3 kW only — up to ₹78,000 from the central PM Surya Ghar scheme, plus up to ₹78,000 from the Delhi government for Delhi homes. Larger systems receive the same maximum subsidy, and the extra capacity pays for itself through bill savings.',
  },
  {
    q: 'Do hybrid systems with batteries get the subsidy?',
    a: 'Yes. Grid-connected hybrid systems qualify for the same residential subsidy as on-grid systems. The battery keeps essential loads running during power cuts.',
  },
  {
    q: 'What could make my final price different?',
    a: 'Extra-high or pergola-style structures, unusually long cable runs between the roof and the meter, and any site-specific civil work are quoted separately after the survey. We show every item in writing before you commit.',
  },
  {
    q: 'How much does a solar pergola cost?',
    a: 'Solar pergolas and elevated structures are custom-built for each roof, so we quote them after a site survey. We have installed a 10 kW solar pergola in DLF Phase 1, Gurugram.',
  },
];

export default function PricingPage() {
  const offerSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Rooftop Solar Installation',
    serviceType: 'Rooftop Solar Panel Installation',
    provider: { '@id': SCHEMA_IDS.organization },
    url: `${SITE_URL}/pricing`,
    areaServed: [
      { '@type': 'State', name: 'Delhi' },
      { '@type': 'State', name: 'Haryana' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Rooftop solar prices — ${PRICE_DATE_LABEL}`,
      itemListElement: (['delhi', 'haryana'] as PriceRegion[]).flatMap((region) =>
        pricePackages.map((pkg) => ({
          '@type': 'Offer',
          name: `${pkg.name} rooftop solar system — ${regionLabels[region].name}`,
          description: pkg.battery ? `${pkg.name} with ${pkg.battery}. ${pkg.bestFor}.` : `${pkg.bestFor}.`,
          price: pkg.prices[region],
          priceCurrency: 'INR',
          validFrom: PRICE_VALID_FROM,
          ...(region === 'haryana' ? { priceValidUntil: PRICE_VALID_UNTIL } : {}),
          eligibleRegion: { '@type': 'State', name: regionLabels[region].name },
          priceSpecification: {
            '@type': 'PriceSpecification',
            price: pkg.prices[region],
            priceCurrency: 'INR',
            valueAddedTaxIncluded: true,
          },
          seller: { '@id': SCHEMA_IDS.organization },
        }))
      ),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />

      {/* Hero */}
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Pricing' }]} />
          <h1 className="font-heading text-3xl font-bold text-text-inverse sm:text-4xl">
            Rooftop Solar Price in Delhi &amp; Haryana
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">
            Starting prices for {PRICE_DATE_LABEL}, GST included. A 3 kW home system in Delhi costs about{' '}
            <span className="font-semibold text-secondary">₹39,000 after subsidy</span>.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <CTAButton text="Delhi prices" href="#delhi" variant="secondary" className="w-full sm:w-auto" />
            <CTAButton
              text="Haryana prices"
              href="#haryana"
              variant="outline"
              className="w-full border-white text-white hover:bg-white hover:text-primary sm:w-auto"
            />
          </div>
          <p className="mt-4 text-sm text-gray-300">{CALLBACK_PROMISE}</p>
        </div>
      </section>

      {/* How payment works */}
      <section className="border-y border-secondary/20 bg-secondary/10">
        <div className="mx-auto flex max-w-5xl items-start gap-3 px-4 py-4 text-sm text-text sm:px-6 lg:px-8">
          <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p>
            <span className="font-semibold">How payment works:</span> you pay the full price at installation. The
            subsidy is credited to your bank account about 45 days after commissioning and net metering. &ldquo;Effective
            cost&rdquo; is what the system costs you once the subsidy arrives.
          </p>
        </div>
      </section>

      <RegionSection region="delhi" />
      <RegionSection region="haryana" />

      {/* Included + warranties */}
      <SectionWrapper>
        <SectionHeading
          title="What's Included in Every Price"
          subtitle="One price for the complete installation — no separate charges for paperwork or net metering."
        />
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5">
          <ul className="space-y-3 lg:col-span-3">
            {includedInEveryPrice.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl bg-bg-white p-4 shadow-sm">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm text-text">{item}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl bg-bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h3 className="font-heading text-base font-bold text-text">Warranties</h3>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              {warrantySummary.map((w) => (
                <div key={w.item} className="flex justify-between gap-3 border-b border-gray-100 pb-2">
                  <dt className="text-text-light">{w.item}</dt>
                  <dd className="text-right font-semibold text-text">{w.term}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-text-light">
              Solar pergolas and extra-high structures are quoted after a site survey —{' '}
              <Link href="/our-work" className="font-semibold text-primary hover:text-primary-light">
                see our 10 kW pergola in DLF Phase 1
              </Link>
              .
            </p>
          </div>
        </div>
      </SectionWrapper>

      <FAQSection faqs={pricingFaqs} />

      {/* CTA */}
      <SectionWrapper className="bg-bg-white">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-text sm:text-3xl">Get Your Exact Price</h2>
          <p className="mx-auto mt-2 max-w-xl text-text-light">
            We survey your roof for free, size the system to your bills, and give you a written quote with the exact
            subsidy you qualify for.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <CTAButton text="Book a Free Site Survey" href="/contact#form" />
            <CTAButton text="See My Savings in 30 Seconds" href="/solar-calculator" variant="outline" />
          </div>
          <Link
            href="/subsidy-guide"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
          >
            How the subsidy works
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
