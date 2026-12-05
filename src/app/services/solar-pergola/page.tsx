import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, MessageCircle, Ruler, Sun, Users, Wrench } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CTAButton from '@/components/CTAButton';
import ProjectCard from '@/components/ProjectCard';
import FAQSection from '@/components/FAQSection';
import { projects } from '@/data/projects';
import { CALLBACK_PROMISE, SCHEMA_IDS, SITE_URL } from '@/lib/site';
import { whatsappHref } from '@/lib/whatsapp';

// Facts confirmed by the founder (Dec 2026): DLF Phase 1 is a real 10 kW solar pergola;
// the Sangam Vihar system sits on a raised frame 8.5–10 ft high so the roof stays usable.
// The pergola structure is built by a fabrication partner, so it is never priced here.

const TITLE = 'Solar Pergola & Raised Solar Structures in Delhi NCR';
const DESCRIPTION =
  'Solar pergolas and raised frames 8.5–10 ft high that keep your terrace usable, in Delhi, Gurgaon and Faridabad. See our 10 kW solar pergola in DLF Phase 1. Free site survey.';

export const metadata: Metadata = {
  title: TITLE,
  alternates: { canonical: '/services/solar-pergola' },
  description: DESCRIPTION,
  openGraph: {
    title: `${TITLE} — Raytrix Energy`,
    description: DESCRIPTION,
    type: 'website',
    siteName: 'Raytrix Energy',
    locale: 'en_IN',
  },
};

const pergolaProjects = projects.filter((p) => ['dlf-phase-1-solar-pergola', 'sangam-vihar-3kw'].includes(p.id));

const benefits = [
  {
    icon: Users,
    title: 'Your terrace stays usable',
    text: 'The panels sit overhead, so the space underneath stays free for sitting, plants, drying clothes or a party, with shade from the summer sun.',
  },
  {
    icon: Ruler,
    title: 'Built 8.5–10 ft high',
    text: 'High enough to walk and sit under comfortably. We set the height for your terrace and the way you want to use it.',
  },
  {
    icon: Sun,
    title: 'More from bifacial panels',
    text: 'Our Adani and Waaree TOPCon panels are bifacial. Raising them lets more reflected light reach their back side.',
  },
  {
    icon: Wrench,
    title: 'Fits crowded roofs',
    text: 'Water tanks, stairwell rooms and railings don’t have to stop you going solar. A raised structure can span over them.',
  },
];

const steps = [
  'Free site survey: we measure the terrace, check the roof, and agree how you want to use the space underneath.',
  'Design: we size the solar system from your bills and design the structure around it.',
  'Structure: the steel pergola is built to our design by our fabrication partner, and Mayank oversees the whole job.',
  'Solar installation: we install the panels, inverter, wiring and earthing, and handle net metering with your DISCOM.',
  'Subsidy and maintenance: we file the subsidy paperwork, and the system includes 5 years of free maintenance.',
];

const faqs = [
  {
    q: 'What is a solar pergola?',
    a: 'A solar pergola is a raised steel structure with solar panels as its roof. It generates electricity like any rooftop system, while the space underneath stays shaded and usable.',
  },
  {
    q: 'How high is a solar pergola?',
    a: 'We usually build them 8.5–10 ft high, so you can walk and sit underneath comfortably. The exact height depends on your terrace and how you want to use it.',
  },
  {
    q: 'Does a solar pergola get the PM Surya Ghar subsidy?',
    a: 'The subsidy depends on your electricity connection and the size of the solar system, not on the type of structure. A home on a domestic connection installing 3 kW or more can get up to ₹78,000 central subsidy, plus up to ₹78,000 Delhi state subsidy in Delhi.',
  },
  {
    q: 'How much does a solar pergola cost?',
    a: 'Every pergola is built for a specific terrace, so we quote it after a free site survey. The solar system itself is priced like our standard systems, which are listed on our pricing page; the structure is quoted on top.',
  },
  {
    q: 'Who builds the pergola structure?',
    a: 'We design the system and install the solar. The steel pergola is built to our design by our fabrication partner, and our founder, Mayank Kaushik, oversees the whole job.',
  },
  {
    q: 'Where have you installed solar pergolas?',
    a: 'We built a 10 kW on-grid solar pergola in DLF Phase 1, Gurugram, and a 3 kW system on a raised frame in Sangam Vihar, South Delhi. We install raised structures across Delhi and Haryana.',
  },
];

export default function SolarPergolaPage() {
  const whatsappLink = whatsappHref(
    "Hi, I'm interested in a solar pergola for my terrace. My locality is: "
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Solar Pergola Installation',
            serviceType: 'Solar pergola and raised solar structure installation',
            provider: { '@id': SCHEMA_IDS.organization },
            url: `${SITE_URL}/services/solar-pergola`,
            areaServed: [
              { '@type': 'State', name: 'Delhi' },
              { '@type': 'State', name: 'Haryana' },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="bg-primary py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Services' }, { label: 'Solar Pergola' }]} />
          <h1 className="font-heading text-3xl font-bold text-text-inverse sm:text-4xl">
            Solar Pergolas That Keep Your Terrace Usable
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-300 sm:text-lg">
            Raised solar structures 8.5–10 ft high for homes in Delhi, Gurgaon and Faridabad. Your panels generate
            power overhead while the terrace below stays shaded and usable, like our 10 kW pergola in DLF Phase 1.
          </p>
          <div
            data-track-location="hero"
            className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
          >
            <CTAButton
              text="Book a free pergola survey"
              href="/contact?type=residential#form"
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
              WhatsApp us a photo of your terrace
            </a>
          </div>
          <p className="mt-3 text-sm text-gray-300">{CALLBACK_PROMISE}</p>
        </div>
      </section>

      {/* Projects */}
      <SectionWrapper>
        <SectionHeading
          title="Our Raised Solar Installations"
          subtitle="Real projects, both built so the space underneath stays usable."
        />
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {pergolaProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </SectionWrapper>

      {/* Benefits */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading title="Why Choose a Solar Pergola?" />
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl bg-bg p-6">
              <b.icon className="h-6 w-6 text-secondary" />
              <h3 className="mt-3 font-heading text-base font-bold text-text">{b.title}</h3>
              <p className="mt-2 text-sm text-text-light">{b.text}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* How it works */}
      <SectionWrapper>
        <SectionHeading title="How We Build It" />
        <ol className="mx-auto max-w-2xl space-y-3">
          {steps.map((step, i) => (
            <li key={step} className="flex items-start gap-3 rounded-xl bg-bg-white p-4 shadow-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-text-inverse">
                {i + 1}
              </span>
              <span className="text-sm text-text">{step}</span>
            </li>
          ))}
        </ol>
      </SectionWrapper>

      {/* Subsidy + price */}
      <SectionWrapper className="bg-bg-white">
        <div className="mx-auto max-w-3xl rounded-2xl bg-secondary/10 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-text">Subsidy and Price</h2>
          <ul className="mt-4 space-y-3 text-sm text-text-light sm:text-base">
            <li className="flex items-start gap-3">
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>
                The subsidy depends on your connection and system size, not the structure: up to ₹1,56,000 in Delhi
                and up to ₹78,000 in Haryana for a 3 kW or larger home system.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>
                The solar system is priced like our standard systems; the pergola structure is quoted after a free
                site survey, because every terrace is different.
              </span>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
            >
              See solar system prices
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/subsidy-guide"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
            >
              How the subsidy works
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <FAQSection faqs={faqs} />

      {/* CTA */}
      <SectionWrapper className="bg-bg-white">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold text-text sm:text-3xl">Planning a Solar Pergola?</h2>
          <p className="mx-auto mt-2 max-w-xl text-text-light">
            We&apos;ll visit your terrace, suggest the height and layout, and give you a written quote for the
            system and the structure.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <CTAButton text="Book a free pergola survey" href="/contact?type=residential#form" />
            <CTAButton text="See Our Work" href="/our-work" variant="outline" />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
