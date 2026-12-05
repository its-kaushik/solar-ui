import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import SocialLinks from './SocialLinks';
import { offices, openingHours, registeredOffice } from '@/data/offices';

const footerLinks = {
  services: {
    title: 'Services',
    links: [
      { label: 'Residential Solar', href: '/services/residential' },
      { label: 'Commercial Solar', href: '/services/commercial' },
      { label: 'Maintenance & AMC', href: '/services/maintenance' },
      { label: 'Solar Pergola', href: '/services/solar-pergola' },
      { label: 'Solar Pricing', href: '/pricing' },
    ],
  },
  subsidy: {
    title: 'Subsidy Guide',
    links: [
      { label: 'PM Surya Ghar Yojana', href: '/subsidy-guide/pm-surya-ghar' },
      { label: 'Delhi State Subsidy', href: '/subsidy-guide/delhi-state-subsidy' },
      { label: 'How to Apply', href: '/subsidy-guide/how-to-apply' },
    ],
  },
  areas: {
    title: 'Service Areas',
    links: [
      { label: 'Solar in Delhi', href: '/service-areas/delhi' },
      { label: 'South Delhi', href: '/service-areas/south-delhi' },
      { label: 'West Delhi & Najafgarh', href: '/service-areas/west-delhi' },
      { label: 'Farmhouse Solar (Chhatarpur)', href: '/service-areas/chhatarpur-farmhouses' },
      { label: 'Solar in Faridabad', href: '/service-areas/faridabad' },
      { label: 'Solar in Gurgaon', href: '/service-areas/gurgaon' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Work', href: '/our-work' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
  },
};

export default function Footer() {
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || '';
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';

  return (
    <footer className="bg-primary-dark pb-16 text-text-inverse lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Top section: brand + link columns */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand column */}
          <div className="lg:col-span-1">
            {/* Logo is navy on white, so it sits on a white card */}
            <Link href="/" className="inline-block rounded-xl bg-white px-4 py-3">
              <Image
                src="/brand/logo-stacked.png"
                alt="Raytrix Energy"
                width={116}
                height={64}
                className="h-16 w-auto"
              />
            </Link>
            <p className="mt-2 text-sm text-gray-300">
              Powering Delhi, One Rooftop at a Time
            </p>

            {/* Contact info */}
            <div className="mt-6 space-y-3">
              {phone && (
                <a
                  href={`tel:+91${phone}`}
                  className="flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  +91 {phone}
                </a>
              )}
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp
                </a>
              )}
              <a
                href="mailto:raytrixenergy@gmail.com"
                className="flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" />
                raytrixenergy@gmail.com
              </a>
              {offices.map((office) => (
                <a
                  key={office.label}
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    <span className="block font-medium text-white">{office.label}</span>
                    {office.fullAddress}
                  </span>
                </a>
              ))}
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Clock className="h-4 w-4 shrink-0" />
                {openingHours.label}
              </div>
            </div>

            {/* Social media */}
            <SocialLinks className="mt-6" />
          </div>

          {/* Link columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-400">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Credentials & badges */}
        <div className="mt-10 border-t border-gray-700 pt-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-300">
            <span>PM Surya Ghar Empanelled Vendor — Delhi &amp; Haryana</span>
            <span className="hidden sm:inline">|</span>
            <span>Net metering: BSES Rajdhani · BSES Yamuna · TPDDL · NDMC · DHBVN · UHBVN</span>
            <span className="hidden sm:inline">|</span>
            <span>MNRE Enrolled</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 border-t border-gray-700 pt-6 text-center text-xs text-gray-400">
          <p>CIN: U35105DL2026OPC465236 &nbsp;·&nbsp; GSTIN: 07AAPCR7379M1ZB</p>
          <p className="mt-1">Registered office: {registeredOffice.fullAddress}</p>
          <p className="mt-1">&copy; {new Date().getFullYear()} Raytrix Energy (OPC) Private Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
