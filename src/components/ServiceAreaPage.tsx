import Link from 'next/link';
import { MapPin, CheckCircle, ArrowRight, MessageCircle } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CTAButton from '@/components/CTAButton';
import ProjectCard from '@/components/ProjectCard';
import TestimonialCard from '@/components/TestimonialCard';
import GoogleRating from '@/components/GoogleRating';
import FAQSection from '@/components/FAQSection';
import OnGridVsHybrid from '@/components/OnGridVsHybrid';
import type { ServiceArea } from '@/data/service-areas';
import { SCHEMA_IDS, CALLBACK_PROMISE } from '@/lib/site';
import { whatsappHref, whatsappMessageForCity } from '@/lib/whatsapp';
import { projects } from '@/data/projects';
import { testimonials } from '@/data/testimonials';
import { googleReviews } from '@/data/reviews';
import {
  PRICE_DATE_LABEL,
  priceAfterSubsidy,
  pricePackages,
  regionLabels,
  subsidyFor,
} from '@/data/pricing';
import { formatCurrency } from '@/lib/format';
import { faridabadOffice } from '@/data/offices';

function installationScope(area: ServiceArea) {
  return [
    'Free site survey and roof assessment',
    'System design and panel layout',
    'Galvanized mounting structure and panel installation',
    'Inverter, DC/AC SPD, lightning arrestor, and earthing',
    `${area.discomShort} net-meter application and bi-directional meter (fee included)`,
    'DISCOM coordination and inspection',
    area.region === 'delhi'
      ? 'Complete PM Surya Ghar and Delhi state subsidy paperwork'
      : 'Complete PM Surya Ghar subsidy paperwork',
    '5 years free maintenance (3 visits/year)',
  ];
}

export default function ServiceAreaPage({ area }: { area: ServiceArea }) {
  const localProjects = area.projectIds
    ? projects.filter((p) => area.projectIds!.includes(p.id))
    : projects.filter((p) => p.serviceArea === area.slug);
  const reviewAreas = area.testimonialAreas ?? [area.city];
  const localTestimonials = testimonials.filter((t) => reviewAreas.some((a) => t.area?.includes(a)));
  const regionName = regionLabels[area.region].name;
  const surveyText = area.surveyCta ?? `Book my free site survey in ${area.city}`;
  const office = area.office;
  const surveyHref = `/contact?city=${area.slug}&type=residential#form`;
  const whatsappLink = whatsappHref(whatsappMessageForCity(area.slug));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `Solar Panel Installation in ${area.city}`,
            // Entities live in the sitewide graph (layout); reference them by @id.
            provider: {
              '@id':
                office === faridabadOffice
                  ? SCHEMA_IDS.faridabadOffice
                  : area.region === 'delhi'
                    ? SCHEMA_IDS.delhiOffice
                    : SCHEMA_IDS.organization,
            },
            areaServed: (area.areaServedNames ?? [area.city]).map((name) => ({ '@type': 'Place', name })),
            serviceType: 'Rooftop Solar Panel Installation',
          }),
        }}
      />

      {/* Hero */}
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Service Areas', href: '/service-areas' },
              ...(area.parent ? [area.parent] : []),
              { label: area.breadcrumbLabel ?? area.city },
            ]}
          />
          <h1 className="font-heading text-3xl font-bold text-text-inverse sm:text-4xl">
            {area.h1 ?? `Solar Panel Installation in ${area.city}`}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">
            {area.heroSubtitle}
          </p>
          <div
            data-track-location="hero"
            className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
          >
            <CTAButton
              text={surveyText}
              href={surveyHref}
              variant="secondary"
              className="w-full sm:w-auto"
            />
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white px-6 font-heading text-base font-semibold text-white transition-colors hover:bg-white hover:text-primary sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              {area.whatsappCta ?? 'WhatsApp us your sector'}
            </a>
          </div>
          <p className="mt-3 text-sm text-gray-300">{CALLBACK_PROMISE}</p>
          <div className="mt-6 flex justify-center">
            <GoogleRating dark />
          </div>
        </div>
      </section>

      {/* Intro */}
      <SectionWrapper>
        <SectionHeading
          title={area.introTitle ?? `Rooftop Solar in ${area.city}`}
          subtitle={`Serviced by ${area.discomFull}`}
        />
        <div className="mx-auto max-w-3xl space-y-4 text-sm leading-relaxed text-text-light sm:text-base">
          {area.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <p>
            Not sure what size you need?{' '}
            <Link href="/solar-calculator" className="font-semibold text-primary hover:text-primary-light">
              Try our free solar calculator
            </Link>{' '}
            or read about{' '}
            <Link href="/services/residential" className="font-semibold text-primary hover:text-primary-light">
              our residential installation process
            </Link>
            .
          </p>
        </div>
      </SectionWrapper>

      {/* Subsidy */}
      <SectionWrapper className="bg-bg-white">
        <div className="mx-auto max-w-3xl rounded-2xl bg-secondary/10 p-6 text-center sm:p-8">
          <p className="font-heading text-sm font-semibold uppercase tracking-wider text-primary">
            {area.subsidyTitle ?? `PM Surya Ghar Subsidy in ${area.city}`}
          </p>
          <p className="mt-2 font-heading text-3xl font-bold text-primary sm:text-4xl">
            Up to {area.subsidyMax}
          </p>
          <div className="mt-4 space-y-3 text-left text-sm leading-relaxed text-text-light sm:text-base">
            {area.subsidyNote.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-5">
            <Link
              href="/subsidy-guide/pm-surya-ghar"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
            >
              Read the PM Surya Ghar Subsidy Guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* DISCOM map (Delhi hub) */}
      {area.discomTable && (
        <SectionWrapper>
          <SectionHeading
            title={`Which DISCOM Serves Your Home in ${area.city}?`}
            subtitle="We handle net metering with every one of them. Your DISCOM's name is printed at the top of your electricity bill."
          />
          <div className="mx-auto max-w-3xl overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 pr-4 font-heading font-bold text-text">DISCOM</th>
                  <th className="py-3 font-heading font-bold text-text">Main areas</th>
                </tr>
              </thead>
              <tbody>
                {area.discomTable.map((row) => (
                  <tr key={row.discom} className="border-b border-gray-100 align-top">
                    <td className="py-3 pr-4 font-semibold whitespace-nowrap text-text">{row.discom}</td>
                    <td className="py-3 text-text-light">
                      {row.areas}
                      {row.guide && (
                        <Link
                          href={row.guide}
                          className="mt-1 flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-light"
                        >
                          Net metering guide <ArrowRight className="h-3 w-3" />
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-text-light">
              DISCOM boundaries don&apos;t always follow colony names, so check your bill if you&apos;re near a border.
            </p>
          </div>
        </SectionWrapper>
      )}

      {/* Page-specific sections */}
      {area.sections?.map((section) => (
        <SectionWrapper key={section.title}>
          <SectionHeading title={section.title} subtitle={section.subtitle} />
          <div className="mx-auto max-w-3xl space-y-4 text-sm leading-relaxed text-text-light sm:text-base">
            {section.paragraphs?.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {section.bullets && (
              <div className="grid gap-4 sm:grid-cols-2">
                {section.bullets.map((b) => (
                  <div key={b.title} className="rounded-2xl bg-bg-white p-5 shadow-sm">
                    <h3 className="font-heading text-base font-bold text-text">{b.title}</h3>
                    <p className="mt-2 text-sm text-text-light">{b.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </SectionWrapper>
      ))}

      {area.hybridComparison && <OnGridVsHybrid />}

      {/* Prices for this region (from src/data/pricing.ts) */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading
          title={`Solar Prices in ${regionName} (${PRICE_DATE_LABEL})`}
          subtitle="Starting prices, GST included. Your exact price is confirmed after a free site survey."
        />
        <div className="mx-auto max-w-3xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 pr-4 font-heading font-bold text-text">System</th>
                <th className="py-3 pr-4 font-heading font-bold text-text">Price</th>
                <th className="py-3 font-heading font-bold text-text">After subsidy (up to)</th>
              </tr>
            </thead>
            <tbody>
              {pricePackages.map((pkg) => (
                <tr key={pkg.id} className="border-b border-gray-100">
                  <td className="py-3 pr-4 font-medium text-text">
                    {pkg.name}
                    {pkg.battery ? ` (${pkg.battery})` : ''}
                  </td>
                  <td className="py-3 pr-4 text-text-light">{formatCurrency(pkg.prices[area.region])}</td>
                  <td className="py-3 font-semibold text-primary">
                    {formatCurrency(priceAfterSubsidy(pkg, area.region))}
                    <span className="ml-1 text-xs font-normal text-text-light">
                      (−{formatCurrency(subsidyFor(pkg, area.region))})
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 text-center">
            <Link
              href={`/pricing#${area.region}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
            >
              What&apos;s included in every price
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* What's included */}
      <SectionWrapper>
        <SectionHeading
          title="What's Included"
          subtitle={`End-to-end installation in ${area.city} — we handle everything, including ${area.discomShort} paperwork.`}
        />
        <div className="mx-auto max-w-2xl space-y-3">
          {installationScope(area).map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-xl bg-bg-white p-4 shadow-sm">
              <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
              <span className="text-sm text-text">{item}</span>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Local projects */}
      {localProjects.length > 0 && (
        <SectionWrapper className="bg-bg-white">
          <SectionHeading
            title={`Our Work in ${area.city}`}
            subtitle={localProjects.length > 1 ? 'Recent installations.' : 'A recent installation in your area.'}
          />
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {localProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </SectionWrapper>
      )}

      {/* Local reviews / social proof */}
      <SectionWrapper>
        <SectionHeading
          title="Trusted by NCR Homeowners"
          subtitle="A 5.0 rating across 25 verified Google reviews."
        />
        <div className="mb-8 flex justify-center">
          <GoogleRating />
        </div>
        {localTestimonials.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {localTestimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        )}
        <div className="mt-8 text-center">
          <a
            href={googleReviews.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
          >
            Read all {googleReviews.count} reviews on Google
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </SectionWrapper>

      {/* Map */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading title={area.mapTitle ?? `Serving All of ${area.city}`} />
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-2xl">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(area.mapQuery)}&t=&z=${area.office ? 13 : 12}&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="256"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${area.city} service area on Google Maps`}
            />
          </div>
          {area.office && (
            <a
              href={area.office.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start justify-center gap-2 text-center text-sm text-text hover:text-primary"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <span className="font-semibold">Our {area.office.label}:</span> {area.office.fullAddress}
              </span>
            </a>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {area.localities.map((loc) => (
              <span
                key={loc}
                className="inline-flex items-center gap-1 rounded-full bg-bg px-3 py-1 text-xs text-text-light"
              >
                <MapPin className="h-3 w-3 text-primary" />
                {loc}
              </span>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Related local pages */}
      {area.related && area.related.length > 0 && (
        <SectionWrapper>
          <SectionHeading title="Related Pages" />
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {area.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group rounded-2xl bg-bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="flex items-center gap-1 font-heading text-base font-bold text-primary">
                  {r.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 block text-sm text-text-light">{r.text}</span>
              </Link>
            ))}
          </div>
        </SectionWrapper>
      )}

      <FAQSection faqs={area.faqs.map((f) => ({ q: f.q, a: f.a }))} />

      {/* CTA */}
      <SectionWrapper className="bg-bg-white">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-text sm:text-3xl">
            {area.surveyCta ? 'Book a Free Site Survey' : `Book a Free Site Survey in ${area.city}`}
          </h2>
          <p className="mt-2 text-text-light">
            We&apos;ll assess your roof and give you an exact quote and subsidy figure — no obligation.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <CTAButton text={surveyText} href={surveyHref} />
            <CTAButton text="See My Savings in 30 Seconds" href="/solar-calculator" variant="outline" />
          </div>
          <Link
            href={`/pricing#${area.region}`}
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
          >
            See our {regionName} prices
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
