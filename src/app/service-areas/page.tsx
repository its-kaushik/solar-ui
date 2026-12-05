import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CTAButton from '@/components/CTAButton';
import { serviceAreas } from '@/data/service-areas';
import { delhiOffice, faridabadOffice } from '@/data/offices';
import { CALLBACK_PROMISE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Service Areas — Rooftop Solar in Delhi & Haryana',
  alternates: { canonical: '/service-areas' },
  description:
    'Rooftop solar installation across Delhi and Haryana: South Delhi, West Delhi, Chhatarpur farmhouses, Gurgaon and Faridabad, from our offices in Sangam Vihar and Faridabad.',
};

// Display order: Delhi hub and its sub-areas, then Haryana.
const ORDER = ['delhi', 'south-delhi', 'west-delhi', 'chhatarpur-farmhouses', 'gurgaon', 'faridabad'];

const LINK_LABELS: Record<string, string> = {
  delhi: 'Solar in Delhi',
  'south-delhi': 'South Delhi',
  'west-delhi': 'West Delhi & Najafgarh',
  'chhatarpur-farmhouses': 'Chhatarpur Farmhouses',
  gurgaon: 'Gurgaon (Gurugram)',
  faridabad: 'Faridabad',
};

export default function ServiceAreasPage() {
  const areas = ORDER.map((slug) => serviceAreas.find((a) => a.slug === slug)).filter(
    (a): a is NonNullable<typeof a> => Boolean(a)
  );
  const groups = [
    { state: 'Delhi', areas: areas.filter((a) => a.region === 'delhi') },
    { state: 'Haryana', areas: areas.filter((a) => a.region === 'haryana') },
  ];

  return (
    <>
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Service Areas' }]} />
          <h1 className="font-heading text-3xl font-bold text-text-inverse sm:text-4xl">
            Where We Install Rooftop Solar
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">
            We are an empanelled PM Surya Ghar vendor for all of Delhi and Haryana, working from our offices in
            Sangam Vihar, South Delhi, and Sector 37, Faridabad.
          </p>
        </div>
      </section>

      {groups.map((group) => (
        <SectionWrapper key={group.state} className={group.state === 'Haryana' ? 'bg-bg-white' : ''}>
          <SectionHeading
            title={group.state}
            subtitle={
              group.state === 'Delhi'
                ? 'Up to ₹1,56,000 subsidy · BSES Rajdhani, BSES Yamuna, TPDDL and NDMC net metering'
                : 'Up to ₹78,000 central subsidy · DHBVN and UHBVN net metering'
            }
          />
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.areas.map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="group flex flex-col rounded-2xl bg-bg p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="flex items-center gap-1 font-heading text-lg font-bold text-primary">
                  {LINK_LABELS[area.slug] ?? area.city}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 text-sm text-text-light">{area.localities.slice(0, 5).join(', ')}</span>
              </Link>
            ))}
          </div>
        </SectionWrapper>
      ))}

      <SectionWrapper>
        <SectionHeading
          title="Elsewhere in Delhi or Haryana?"
          subtitle="We take projects anywhere in Delhi and Haryana within reach of our offices, including Palwal and Ballabgarh."
        />
        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          {[delhiOffice, faridabadOffice].map((office) => (
            <a
              key={office.label}
              href={office.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 rounded-2xl bg-bg-white p-5 text-sm text-text shadow-sm hover:text-primary"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <span className="font-semibold">{office.label}</span>
                <br />
                {office.fullAddress}
              </span>
            </a>
          ))}
        </div>
        <div className="mt-8 text-center">
          <CTAButton text="Book a Free Site Survey" href="/contact#form" />
          <p className="mt-3 text-sm text-text-light">{CALLBACK_PROMISE}</p>
        </div>
      </SectionWrapper>
    </>
  );
}
