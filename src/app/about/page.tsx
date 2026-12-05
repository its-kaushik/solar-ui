import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  Shield,
  Award,
  Target,
  Eye,
  Heart,
  Sparkles,
  Lightbulb,
  Leaf,
  MapPin,
  BadgeCheck,
  HardHat,
} from 'lucide-react';
import Image from 'next/image';
import { ENTITY_STATEMENT, founder } from '@/lib/site';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CTAButton from '@/components/CTAButton';


export const metadata: Metadata = {
  title: 'About Us',
  alternates: { canonical: '/about' },
  description:
    'Raytrix Energy (OPC) Private Limited is a PM Surya Ghar empanelled rooftop solar company based in Sangam Vihar, South Delhi, with a branch in Faridabad. Our story, founder, and credentials.',
  openGraph: {
    title: 'About Us — Raytrix Energy',
    description:
      'Raytrix Energy (OPC) Private Limited is a PM Surya Ghar empanelled rooftop solar company based in Sangam Vihar, South Delhi, with a branch in Faridabad. Our story, founder, and credentials.',
    type: 'website',
    siteName: 'Raytrix Energy',
    locale: 'en_IN',
  },
};

const values = [
  {
    icon: Sparkles,
    title: 'Quality First',
    description: 'We use only top-tier equipment from trusted manufacturers like Adani and Waaree.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'No hidden costs, no surprises. We clearly explain every step, cost, and timeline upfront.',
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'From site survey to subsidy disbursement, we are with you at every step. 5 years free maintenance included.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Every rooftop solar system reduces carbon emissions and contributes to a cleaner Delhi.',
  },
];

const credentials = [
  { icon: Shield, label: 'PM Surya Ghar Yojana — Empanelled Vendor (Delhi & Haryana)' },
  { icon: BadgeCheck, label: 'Net metering — BSES, TPDDL, NDMC, DHBVN & UHBVN' },
  { icon: Award, label: 'MNRE — Enrolled' },
  { icon: BadgeCheck, label: 'CIN — U35105DL2026OPC465236' },
  { icon: BadgeCheck, label: 'GSTIN — 07AAPCR7379M1ZB' },
  { icon: BadgeCheck, label: 'MSME Registered' },
];

const serviceAreas = [
  { area: 'Delhi', type: 'Up to ₹1,56,000 subsidy (central + Delhi state), plus GBI', highlight: true },
  { area: 'Faridabad', type: 'Up to ₹78,000 central PM Surya Ghar subsidy', highlight: false },
  { area: 'Gurgaon', type: 'Up to ₹78,000 central PM Surya Ghar subsidy', highlight: false },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <h1 className="font-heading text-3xl font-bold text-text-inverse sm:text-4xl">
            About Raytrix Energy
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">
            Powering Delhi&apos;s homes and businesses with clean, affordable solar energy.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-bg-white p-6 shadow-md">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h2 className="font-heading text-xl font-bold text-text">Our Mission</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-light">
                To make rooftop solar accessible to every home and business in Delhi-NCR by providing
                end-to-end installation services with complete government subsidy assistance, ensuring
                quality, transparency, and long-term value.
              </p>
            </div>
            <div className="rounded-2xl bg-bg-white p-6 shadow-md">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10">
                <Lightbulb className="h-5 w-5 text-secondary" />
              </div>
              <h2 className="font-heading text-xl font-bold text-text">Our Vision</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-light">
                A Delhi where every rooftop generates clean solar power — reducing electricity bills,
                earning through government incentives, and contributing to a sustainable future.
                Har Chhat Pe Solar.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Company Story */}
      <SectionWrapper className="bg-bg-white">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Our Story" />
          <div className="prose prose-gray mx-auto max-w-none text-text-light">
            <p>{ENTITY_STATEMENT}</p>
            <p>
              We handle the complete solar journey — from the first roof survey to panel installation,
              net metering with BSES Rajdhani, BSES Yamuna, Tata Power-DDL (TPDDL), NDMC, DHBVN and UHBVN,
              and the government subsidy application. Our customers don&apos;t need to deal with paperwork
              or the DISCOM themselves.
            </p>
            <p>
              We work across all of Delhi and Haryana. Delhi homes get the largest benefit (central PM Surya
              Ghar plus the Delhi state subsidy, up to ₹1,56,000, and GBI), while homes in Haryana —
              including Faridabad and Gurgaon — get the central PM Surya Ghar subsidy of up to ₹78,000.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Founder */}
      <SectionWrapper id="founder">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Meet the Founder" />
          <div className="rounded-2xl bg-bg-white p-6 shadow-md sm:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <Image
                src={founder.photo}
                alt={founder.photoAlt}
                width={160}
                height={160}
                className="h-32 w-32 flex-shrink-0 rounded-full object-cover sm:h-40 sm:w-40"
              />
              <div className="text-center sm:text-left">
                <h3 className="font-heading text-xl font-bold text-text">{founder.name}</h3>
                <p className="text-sm font-medium text-primary">{founder.role}</p>
                <p className="mt-1 text-xs text-text-light">{founder.educationShort}</p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  <HardHat className="h-3.5 w-3.5" />
                  Personally oversees every installation
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-light sm:text-base">
              {founder.story.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p className="font-heading font-semibold text-text">— {founder.name}</p>
            </div>

            <div className="mt-6 rounded-xl bg-bg p-4 text-sm text-text-light">
              <span className="font-semibold text-text">Our team: </span>
              Installations are carried out by our in-house installation team, with Mayank overseeing every
              project — from the roof survey to commissioning and the DISCOM inspection.
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Credentials */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading
          title="Our Credentials"
          subtitle="Registered, enrolled, and empanelled — the trust signals that matter."
        />
        <div className="mx-auto max-w-3xl">
          <div className="grid gap-3 sm:grid-cols-2">
            {credentials.map((cred) => (
              <div
                key={cred.label}
                className="flex items-center gap-3 rounded-xl bg-bg p-4"
              >
                <cred.icon className="h-5 w-5 flex-shrink-0 text-accent" />
                <span className="text-sm font-medium text-text">{cred.label}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Service Areas */}
      <SectionWrapper>
        <SectionHeading
          title="Service Areas"
          subtitle="Where we install solar systems."
        />
        <div className="mx-auto max-w-2xl">
          <div className="space-y-3">
            {serviceAreas.map((sa) => (
              <div
                key={sa.area}
                className={`flex items-center justify-between rounded-xl p-4 ${
                  sa.highlight ? 'bg-primary/5 border border-primary/20' : 'bg-bg-white shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MapPin className={`h-5 w-5 ${sa.highlight ? 'text-primary' : 'text-text-light'}`} />
                  <span className="font-heading font-bold text-text">{sa.area}</span>
                </div>
                <span className="text-sm text-text-light">{sa.type}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-text-light">
            Subsidies apply to residential connections. The Delhi state subsidy and GBI apply to Delhi
            connections only (BSES, TPDDL or NDMC); Haryana homes get the central PM Surya Ghar subsidy.
          </p>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading
          title="Our Values"
          subtitle="What drives every installation we do."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                <v.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-heading text-base font-bold text-text">{v.title}</h3>
              <p className="mt-1 text-sm text-text-light">{v.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-text sm:text-3xl">
            Ready to Go Solar?
          </h2>
          <p className="mt-2 text-text-light">
            Get a free consultation and find out how much you can save.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <CTAButton text="Book a Free Site Survey" href="/contact" />
            <CTAButton text="See My Savings in 30 Seconds" href="/solar-calculator" variant="outline" />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
