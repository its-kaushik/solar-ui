import {
  delhiOffice,
  faridabadOffice,
  geoCoordinates,
  openingHoursSchema,
  postalAddress,
  type Office,
} from '@/data/offices';
import {
  BRAND_NAME,
  ENTITY_STATEMENT,
  LEGAL_NAME,
  SCHEMA_IDS,
  SITE_URL,
  founder,
  socialProfiles,
} from '@/lib/site';

const LOGO = `${SITE_URL}/brand/logo-stacked.png`;
const EMAIL = 'raytrixenergy@gmail.com';

const KNOWS_ABOUT = [
  'Rooftop solar installation',
  'PM Surya Ghar Muft Bijli Yojana subsidy',
  'Delhi state solar subsidy',
  'Net metering',
  'BSES Rajdhani net metering',
  'BSES Yamuna net metering',
  'Tata Power-DDL (TPDDL) net metering',
  'NDMC net metering',
  'DHBVN net metering',
  'UHBVN net metering',
  'DCR solar panels',
  'TOPCon bifacial solar panels',
  'Hybrid solar with battery backup',
  'Solar pergola',
  'Solar for farmhouses',
];

const AREA_SERVED = [
  { '@type': 'State', name: 'Delhi' },
  { '@type': 'State', name: 'Haryana' },
  { '@type': 'City', name: 'New Delhi' },
  { '@type': 'City', name: 'Faridabad' },
  { '@type': 'City', name: 'Gurugram' },
];

function telephone() {
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER;
  return phone ? `+91${phone}` : undefined;
}

function officeNode(office: Office, id: string, url: string) {
  return {
    '@type': 'LocalBusiness',
    '@id': id,
    name: `${BRAND_NAME} — ${office.label}`,
    parentOrganization: { '@id': SCHEMA_IDS.organization },
    url,
    image: LOGO,
    logo: LOGO,
    telephone: telephone(),
    email: EMAIL,
    address: postalAddress(office),
    geo: geoCoordinates(office),
    hasMap: office.gbpUrl,
    openingHoursSpecification: openingHoursSchema,
    areaServed: AREA_SERVED,
    knowsAbout: KNOWS_ABOUT,
  };
}

/**
 * Sitewide entity graph: Organization, both offices, the founder and the website.
 * Rendered once in the root layout; page-level schema (Service, BlogPosting, FAQ…)
 * points at these nodes by `@id` rather than repeating them.
 */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': SCHEMA_IDS.organization,
        name: BRAND_NAME,
        legalName: LEGAL_NAME,
        alternateName: LEGAL_NAME,
        description: ENTITY_STATEMENT,
        url: SITE_URL,
        logo: LOGO,
        image: LOGO,
        email: EMAIL,
        telephone: telephone(),
        address: postalAddress(delhiOffice),
        founder: { '@id': SCHEMA_IDS.founder },
        taxID: '07AAPCR7379M1ZB',
        identifier: { '@type': 'PropertyValue', propertyID: 'CIN', value: 'U35105DL2026OPC465236' },
        areaServed: AREA_SERVED,
        knowsAbout: KNOWS_ABOUT,
        department: [{ '@id': SCHEMA_IDS.delhiOffice }, { '@id': SCHEMA_IDS.faridabadOffice }],
        sameAs: [...socialProfiles, delhiOffice.gbpUrl, faridabadOffice.gbpUrl],
      },
      officeNode(delhiOffice, SCHEMA_IDS.delhiOffice, SITE_URL),
      officeNode(faridabadOffice, SCHEMA_IDS.faridabadOffice, `${SITE_URL}/service-areas/faridabad`),
      {
        '@type': 'Person',
        '@id': SCHEMA_IDS.founder,
        name: founder.name,
        jobTitle: founder.role,
        description: `${founder.role} of ${LEGAL_NAME}. ${founder.oversight}`,
        image: `${SITE_URL}${founder.photo}`,
        url: `${SITE_URL}/about#founder`,
        worksFor: { '@id': SCHEMA_IDS.organization },
        alumniOf: { '@type': 'CollegeOrUniversity', name: founder.institution },
        knowsAbout: KNOWS_ABOUT.slice(0, 10),
      },
      {
        '@type': 'WebSite',
        '@id': SCHEMA_IDS.website,
        name: BRAND_NAME,
        alternateName: LEGAL_NAME,
        url: SITE_URL,
        publisher: { '@id': SCHEMA_IDS.organization },
        inLanguage: 'en-IN',
      },
    ],
  };
}
