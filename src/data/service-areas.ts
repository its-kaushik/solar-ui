import { delhiOffice, faridabadOffice, type Office } from '@/data/offices';
import type { PriceRegion } from '@/data/pricing';

export interface ServiceAreaFAQ {
  q: string;
  a: string;
}

/** A page-specific content block (keeps each location page unique, not a reworded template). */
export interface ServiceAreaSection {
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  bullets?: { title: string; text: string }[];
}

export interface ServiceArea {
  slug: string;
  city: string;
  state: string;
  /** Drives DISCOM/subsidy wording, the price table and the pricing link. */
  region: PriceRegion;
  /** Overrides — defaults are built from `city`. */
  h1?: string;
  introTitle?: string;
  subsidyTitle?: string;
  mapTitle?: string;
  surveyCta?: string;
  whatsappCta?: string;
  /** Breadcrumb parent, e.g. the Delhi hub for a Delhi sub-area, and this page's own crumb label. */
  parent?: { label: string; href: string };
  breadcrumbLabel?: string;
  /** Projects to show, by id; defaults to projects whose serviceArea is this slug. */
  projectIds?: string[];
  /** Review `area` substrings to show; defaults to [city]. */
  testimonialAreas?: string[];
  /** schema.org areaServed names (Place); defaults to the city. */
  areaServedNames?: string[];
  /** Which DISCOM serves which part of the area (Delhi hub). */
  /** DISCOMs and their areas; `guide` links that DISCOM's net-metering guide. */
  discomTable?: { discom: string; areas: string; guide?: string }[];
  /** Show the 5 kW on-grid vs hybrid worked example (Faridabad only: the hybrid price is Haryana-only). */
  hybridComparison?: boolean;
  /** Unique sections, rendered after the subsidy block. */
  sections?: ServiceAreaSection[];
  /** Related local pages. */
  related?: { label: string; href: string; text: string }[];
  discomShort: string;
  discomFull: string;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  /** Maximum central subsidy shown on the page, e.g. "₹78,000". */
  subsidyMax: string;
  /** Localities used to match projects/testimonials is done by city name; these are for display. */
  localities: string[];
  /** "Solar in {city}" body paragraphs. */
  intro: string[];
  /** Subsidy explanation paragraphs. */
  subsidyNote: string[];
  /** Google Maps embed query. */
  mapQuery: string;
  /** Local office in this city, if we have one. */
  office?: Office;
  faqs: ServiceAreaFAQ[];
}

export const serviceAreas: ServiceArea[] = [
  {
    slug: 'faridabad',
    city: 'Faridabad',
    state: 'Haryana',
    region: 'haryana',
    discomShort: 'DHBVN',
    discomFull: 'Dakshin Haryana Bijli Vitran Nigam (DHBVN)',
    metaTitle: 'Solar Panel Installation in Faridabad',
    metaDescription:
      'Rooftop solar installation in Faridabad with up to ₹78,000 PM Surya Ghar subsidy. We handle DHBVN net metering, paperwork, and end-to-end installation. Free site survey.',
    heroSubtitle:
      'Rooftop solar for Faridabad homes with up to ₹78,000 central subsidy — from our local office in Ashoka Enclave Part II, Sector 37, we handle your DHBVN net metering, PM Surya Ghar application, and installation end to end.',
    subsidyMax: '₹78,000',
    localities: [
      'NIT Faridabad',
      'Greater Faridabad (Neharpar)',
      'Sectors 15–89',
      'Ballabgarh',
      'Surajkund',
      'Old Faridabad',
    ],
    intro: [
      "Faridabad's electricity bills climb every summer as cooling load peaks, and with so many independent houses and multi-storey homes across the city, rooftop solar is one of the most effective ways to bring those bills down. Raytrix Energy installs grid-connected rooftop solar across Faridabad — from NIT Faridabad and the older sectors to Greater Faridabad (Neharpar), Ballabgarh, and Surajkund — and our Faridabad office in Ashoka Enclave Part II, Sector 37 means site surveys, installs, and maintenance visits are handled by a team that is close by.",
      'Because Faridabad falls under Dakshin Haryana Bijli Vitran Nigam (DHBVN) rather than a Delhi DISCOM such as BSES or TPDDL, net metering and approvals are processed through DHBVN. We know the DHBVN application flow and manage the feasibility approval, bi-directional meter change, and inspection on your behalf — so you never have to navigate the DISCOM yourself.',
      'A typical Faridabad home installs a 2–5 kW system. At roughly 4 units per day for every 1 kW, a 3 kW system generates about 360 units a month — enough to offset most of a mid-sized household’s consumption, with surplus units exported to the grid and credited on your DHBVN bill through net metering.',
    ],
    subsidyNote: [
      'Faridabad homeowners are eligible for the central PM Surya Ghar Muft Bijli Yojana subsidy of up to ₹78,000 for a 3 kW or larger residential system — ₹30,000 per kW for the first 2 kW plus ₹18,000 for the third kW. This is a national scheme and applies in Haryana exactly as it does elsewhere in India; the application is filed on the national portal with DHBVN as your DISCOM.',
      'One honest clarification: the additional Delhi state subsidy (up to ₹78,000) applies only to Delhi connections (BSES, TPDDL or NDMC), not in Haryana. So a Faridabad home qualifies for up to ₹78,000 central subsidy rather than the ₹1,56,000 combined figure quoted for Delhi. (Low-income families with a family income of up to ₹3 lakh in Haryana’s Family ID, using under 2,400 units a year and with a sanctioned load of up to 2 kW, may get up to ₹50,000 extra from the Haryana government.) We confirm the exact amount for your system upfront — no surprises.',
    ],
    mapQuery: faridabadOffice.mapQuery,
    office: faridabadOffice,
    hybridComparison: true,
    related: [
      {
        label: 'DHBVN net metering, step by step',
        href: '/blog/dhbvn-net-metering-gurgaon-faridabad',
        text: 'The two-portal application, HERC timelines, fees and documents.',
      },
      {
        label: 'Solar in Gurgaon',
        href: '/service-areas/gurgaon',
        text: 'Our DLF Phase 1 solar pergola and larger Gurgaon homes.',
      },
      {
        label: 'Haryana solar prices',
        href: '/pricing#haryana',
        text: 'Starting prices before and after subsidy, GST included.',
      },
    ],
    faqs: [
      {
        q: 'Do you have an office in Faridabad?',
        a: `Yes. Our Faridabad office is at ${faridabadOffice.fullAddress}. You are welcome to visit, or book a free site survey and we will come to you.`,
      },
      {
        q: 'Do I get a solar subsidy in Faridabad?',
        a: 'Yes. Faridabad homes qualify for the central PM Surya Ghar subsidy of up to ₹78,000 for a 3 kW or larger residential system. The Delhi state subsidy is Delhi-only, so for most homes the benefit here is the central subsidy of up to ₹78,000. Low-income families with a family income of up to ₹3 lakh in Haryana’s Family ID, using under 2,400 units a year and with a sanctioned load of up to 2 kW, may get up to ₹50,000 extra from the Haryana government.',
      },
      {
        q: 'Which DISCOM handles net metering in Faridabad?',
        a: 'Faridabad is served by Dakshin Haryana Bijli Vitran Nigam (DHBVN). Your net-metering feasibility approval, bi-directional meter, and inspection are all processed through DHBVN, and we manage that paperwork for you.',
      },
      {
        q: 'How much does a solar system cost in Faridabad?',
        a: 'Our 3 kW on-grid system for Faridabad homes starts at ₹1,80,000 including GST (December 2026) — about ₹1,02,000 after the ₹78,000 central subsidy. A 5 kW system starts at ₹2,60,000, or ₹4,25,000 as a hybrid with a Deye 5 kWh lithium battery for power cuts. Your exact price depends on your roof, so we confirm it after a free site survey, and we can help arrange a solar loan for the balance. All sizes are listed on our pricing page.',
      },
      {
        q: 'Should I choose an on-grid or a hybrid solar system in Faridabad?',
        a: 'Choose on-grid if power cuts are rare where you live: it costs less and pays back fastest. Choose hybrid if cuts are common, or if you already run an inverter and battery. An on-grid system switches off during a DHBVN power cut for safety, while a hybrid keeps your chosen circuits running from its battery. A 5 kW on-grid system is ₹2,60,000 and a 5 kW hybrid with a Deye 5 kWh lithium battery is ₹4,25,000 (GST included, December 2026), and both get the same ₹78,000 subsidy. The battery runs fans, lights, Wi-Fi and the fridge for about 8 hours.',
      },
      {
        q: 'Which areas of Faridabad do you cover?',
        a: 'We install across Faridabad, including NIT Faridabad, Greater Faridabad (Neharpar), Sectors 15–89, Ballabgarh, Surajkund, and Old Faridabad. If you are unsure about your area, send us your location on WhatsApp and we will confirm.',
      },
      {
        q: 'How long does the whole process take?',
        a: 'The physical installation usually takes 1–2 days. Home systems up to 10 kW need no DHBVN feasibility study, and DHBVN must inspect within 7 days of the work completion report before fitting the net meter. The subsidy is credited to your bank account about 45 days after commissioning and net metering.',
      },
    ],
  },
  {
    slug: 'gurgaon',
    city: 'Gurgaon',
    state: 'Haryana',
    region: 'haryana',
    discomShort: 'DHBVN',
    discomFull: 'Dakshin Haryana Bijli Vitran Nigam (DHBVN)',
    metaTitle: 'Solar Panel Installation in Gurgaon (Gurugram)',
    metaDescription:
      'Rooftop solar installation in Gurgaon (Gurugram) with up to ₹78,000 PM Surya Ghar subsidy. DHBVN net metering, paperwork, and end-to-end installation. Free site survey.',
    heroSubtitle:
      'Rooftop solar and solar pergolas for Gurgaon (Gurugram) homes, from DLF Phase 1 to Golf Course Road. Up to ₹78,000 central subsidy, with DHBVN net metering and PM Surya Ghar paperwork handled end to end.',
    whatsappCta: 'WhatsApp us your sector',
    subsidyMax: '₹78,000',
    localities: [
      'DLF Phases 1–5',
      'Sushant Lok',
      'Nirvana Country',
      'South City',
      'Sohna Road',
      'Golf Course Road',
      'Palam Vihar',
      'New Gurgaon sectors',
    ],
    intro: [
      'Gurgaon has some of the highest household electricity bills in the NCR, driven by year-round cooling load across its builder floors, independent floors, and villas. Rooftop solar pays back quickly here, and Raytrix Energy installs across Gurugram — DLF phases, Sushant Lok, Nirvana Country, South City, Sohna Road, Golf Course Road, Palam Vihar, and the New Gurgaon sectors.',
      'Gurgaon is served by Dakshin Haryana Bijli Vitran Nigam (DHBVN), so net metering and approvals go through DHBVN rather than a Delhi DISCOM such as BSES or TPDDL. We manage the DHBVN feasibility approval, bi-directional meter installation, and inspection for you as part of a fully managed, end-to-end installation.',
      'Independent floors and villas in Gurgaon typically install 3–6 kW systems. One of our customers in Nirvana Country installed a 5 kW system and received the subsidy within a month — the kind of turnaround we aim for on every project.',
      'In DLF Phase 1 we installed a 10 kW on-grid solar pergola over the terrace. It powers the home and gives the family a shaded, usable space underneath instead of a roof covered in panels.',
    ],
    sections: [
      {
        title: 'Solar for Larger Gurgaon Homes',
        subtitle: 'DLF phases, Golf Course Road and villas with high bills.',
        bullets: [
          {
            title: 'Keep the terrace usable',
            text: 'A solar pergola or raised frame, 8.5–10 ft high, puts the panels overhead so the terrace stays usable. Our DLF Phase 1 pergola is a 10 kW example.',
          },
          {
            title: 'Size for savings, not just the subsidy',
            text: 'The central subsidy is calculated on the first 3 kW, so in a large home most of the return comes from bill savings. We size the system from your bills across the year.',
          },
          {
            title: '3-phase homes',
            text: 'Larger systems usually use a 3-phase inverter, which needs a 3-phase connection. We check your connection and sanctioned load during the survey and handle any DHBVN paperwork.',
          },
          {
            title: 'Battery backup',
            text: 'A hybrid system with a battery keeps essentials running during a power cut. Hybrid systems qualify for the same subsidy as on-grid.',
          },
        ],
      },
    ],
    related: [
      {
        label: 'DHBVN net metering, step by step',
        href: '/blog/dhbvn-net-metering-gurgaon-faridabad',
        text: 'The two-portal application, HERC timelines, fees and documents.',
      },
      {
        label: 'Solar pergolas',
        href: '/services/solar-pergola',
        text: 'Raised solar structures that keep your terrace usable, like our DLF Phase 1 project.',
      },
      {
        label: 'Our work',
        href: '/our-work',
        text: 'Photos of our real installations in Gurgaon and Delhi.',
      },
    ],
    subsidyNote: [
      'Gurgaon homeowners are eligible for the central PM Surya Ghar Muft Bijli Yojana subsidy of up to ₹78,000 for a 3 kW or larger residential system — ₹30,000 per kW for the first 2 kW plus ₹18,000 for the third kW. It is a national scheme, filed on the national portal with DHBVN as your DISCOM, and applies in Haryana just as it does across India.',
      'To be clear: because Gurgaon is in Haryana and not served by a Delhi DISCOM, the extra Delhi state subsidy does not apply — your home qualifies for up to ₹78,000 central subsidy, not the ₹1,56,000 Delhi figure. (Low-income families with a family income of up to ₹3 lakh in Haryana’s Family ID, using under 2,400 units a year and with a sanctioned load of up to 2 kW, may get up to ₹50,000 extra from the Haryana government.) We confirm the exact amount for your roof before you commit.',
    ],
    mapQuery: 'Gurgaon, Haryana',
    faqs: [
      {
        q: 'Do I get a solar subsidy in Gurgaon?',
        a: 'Yes. Gurgaon (Gurugram) homes qualify for the central PM Surya Ghar subsidy of up to ₹78,000 for a 3 kW or larger residential system. The Delhi state subsidy is Delhi-only and does not apply in Haryana, so for most homes the benefit is the central subsidy of up to ₹78,000. Low-income families with a family income of up to ₹3 lakh in Haryana’s Family ID, using under 2,400 units a year and with a sanctioned load of up to 2 kW, may get up to ₹50,000 extra from the Haryana government.',
      },
      {
        q: 'Which DISCOM handles net metering in Gurgaon?',
        a: 'Gurgaon is served by Dakshin Haryana Bijli Vitran Nigam (DHBVN). The net-metering feasibility approval, bi-directional meter, and inspection are processed through DHBVN, and we handle that paperwork for you.',
      },
      {
        q: 'How much does a solar system cost in Gurgaon?',
        a: 'Our 3 kW on-grid system for Gurgaon homes starts at ₹1,80,000 including GST (December 2026) — about ₹1,02,000 after the ₹78,000 central subsidy. A 5 kW system starts at ₹2,60,000 and a 10 kW system at ₹3,80,000. Solar pergolas are quoted after a site survey. We confirm your exact price after a free site survey and can help arrange a solar loan for the balance.',
      },
      {
        q: 'Which areas of Gurgaon do you cover?',
        a: 'We install across Gurugram — including DLF phases, Sushant Lok, Nirvana Country, South City, Sohna Road, Golf Course Road, Palam Vihar, and the New Gurgaon sectors. Share your location on WhatsApp and we will confirm coverage for your address.',
      },
      {
        q: 'How long does the whole process take?',
        a: 'Installation itself is usually 1–2 days. Home systems up to 10 kW need no DHBVN feasibility study, and DHBVN must inspect within 7 days of the work completion report before fitting the net meter. The subsidy is credited to your bank account about 45 days after commissioning and net metering.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Delhi hub — backed by: HQ in Sangam Vihar, Sangam Vihar 3 kW + Jharoda Kalan 15 kW
  // projects, Google reviews from Sangam Vihar, South Extension, Saket and Dera Mandi.
  {
    slug: 'delhi',
    city: 'Delhi',
    state: 'Delhi',
    region: 'delhi',
    discomShort: 'BSES, TPDDL or NDMC',
    discomFull: 'BSES Rajdhani, BSES Yamuna, Tata Power-DDL (TPDDL) and NDMC',
    metaTitle: 'Solar Panel Installation in Delhi',
    metaDescription:
      'Rooftop solar across Delhi from our Sangam Vihar office. Empanelled PM Surya Ghar vendor: up to ₹1,56,000 subsidy, with BSES, TPDDL and NDMC net metering handled for you.',
    heroSubtitle:
      'Empanelled PM Surya Ghar vendor based in Sangam Vihar, South Delhi. Up to ₹1,56,000 in central and Delhi subsidy for a 3 kW home system, with your BSES, TPDDL or NDMC net metering handled end to end.',
    subsidyMax: '₹1,56,000',
    subsidyTitle: 'Solar Subsidy in Delhi',
    whatsappCta: 'WhatsApp us your locality',
    areaServedNames: ['Delhi', 'South Delhi', 'West Delhi', 'Najafgarh'],
    testimonialAreas: ['Delhi'],
    localities: [
      'Sangam Vihar',
      'Saket',
      'South Extension',
      'Greater Kailash',
      'Defence Colony',
      'Vasant Kunj',
      'Chhatarpur',
      'Mehrauli',
      'Dwarka',
      'Janakpuri',
      'Najafgarh',
      'Jharoda Kalan',
      'Mayur Vihar',
      'Preet Vihar',
      'Rohini',
      'Pitampura',
    ],
    intro: [
      'Raytrix Energy is based in Sangam Vihar, South Delhi, and installs rooftop solar for homes across the city. As an empanelled PM Surya Ghar Muft Bijli Yojana vendor, we handle the whole job: site survey, system design, installation, net metering with your DISCOM, and both the central and Delhi state subsidy applications. Our founder, Mayank Kaushik, personally oversees every installation.',
      'Our Delhi work includes a 3 kW system in Sangam Vihar and a 15 kW installation in Jharoda Kalan, near Najafgarh: three 5 kW systems on one roof, one for each electricity connection, each with its own subsidy. Homeowners in South Extension, Saket and Dera Mandi have reviewed our work on Google.',
      'Delhi homes get some of the most generous rooftop solar support in India: up to ₹78,000 from the central PM Surya Ghar scheme plus up to ₹78,000 from the Delhi government. On a 3 kW on-grid system priced from ₹1,95,000, that brings your cost down to about ₹39,000 once the subsidy is credited.',
    ],
    subsidyNote: [
      'A Delhi home installing 3 kW or more on a domestic connection qualifies for up to ₹78,000 central subsidy under PM Surya Ghar plus up to ₹78,000 Delhi state subsidy: up to ₹1,56,000 in total. This includes homes that use more than 400 units a month.',
      'The subsidy is calculated on the first 3 kW, so a larger system gets the same maximum and the extra capacity pays for itself through bill savings. Hybrid systems with a battery qualify too. You pay for the system at installation, and the subsidy is credited to your bank account about 45 days after commissioning and net metering.',
    ],
    discomTable: [
      {
        discom: 'BSES Rajdhani (BRPL)',
        guide: '/blog/bses-net-metering-process-delhi',
        areas: 'South and West Delhi: Saket, Greater Kailash, Vasant Kunj, Chhatarpur, Sangam Vihar, Dwarka, Janakpuri, Najafgarh',
      },
      {
        discom: 'BSES Yamuna (BYPL)',
        guide: '/blog/bses-net-metering-process-delhi',
        areas: 'East and Central Delhi: Mayur Vihar, Preet Vihar, Laxmi Nagar, Shahdara, Chandni Chowk',
      },
      {
        discom: 'Tata Power-DDL (TPDDL)',
        guide: '/blog/tpddl-net-metering-process-delhi',
        areas: 'North and North-West Delhi: Rohini, Pitampura, Model Town, Shalimar Bagh, Narela',
      },
      {
        discom: 'NDMC',
        areas: 'The New Delhi Municipal Council area: Connaught Place, Chanakyapuri, Golf Links',
      },
    ],
    related: [
      {
        label: 'Solar in South Delhi',
        href: '/service-areas/south-delhi',
        text: 'Greater Kailash, Saket, Vasant Vihar and Defence Colony, with raised frames that keep your terrace usable.',
      },
      {
        label: 'West Delhi & Najafgarh',
        href: '/service-areas/west-delhi',
        text: 'Multi-floor homes where each floor’s connection gets its own system and subsidy.',
      },
      {
        label: 'Farmhouse solar in Chhatarpur',
        href: '/service-areas/chhatarpur-farmhouses',
        text: 'Large on-grid and hybrid systems for farmhouses in Chhatarpur, Sainik Farms, Sultanpur and Westend Greens.',
      },
      {
        label: 'BSES net metering, step by step',
        href: '/blog/bses-net-metering-process-delhi',
        text: 'What happens between installation and your first net-metered bill.',
      },
      {
        label: 'Delhi state subsidy (2026)',
        href: '/subsidy-guide/delhi-state-subsidy',
        text: 'How the Delhi top-up subsidy works after the September 2026 policy amendment.',
      },
    ],
    mapQuery: 'Raytrix Energy, Sangam Vihar, New Delhi',
    mapTitle: 'Serving All of Delhi from Sangam Vihar',
    office: delhiOffice,
    faqs: [
      {
        q: 'How much solar subsidy can I get in Delhi?',
        a: 'A Delhi home installing 3 kW or more on a domestic connection can get up to ₹1,56,000: up to ₹78,000 from the central PM Surya Ghar scheme plus up to ₹78,000 from the Delhi government. It is credited to your bank account about 45 days after commissioning and net metering.',
      },
      {
        q: 'Do I still get the Delhi subsidy if my home uses more than 400 units a month?',
        a: 'Yes. Homes using more than 400 units a month still qualify for the Delhi state subsidy of up to ₹78,000, on top of the central subsidy of up to ₹78,000.',
      },
      {
        q: 'What does a 3 kW solar system cost in Delhi?',
        a: 'Our 3 kW on-grid system in Delhi starts at ₹1,95,000 including GST (December 2026), which comes to about ₹39,000 after the full ₹1,56,000 subsidy. A 3 kW hybrid system with a 3 kWh battery starts at ₹2,70,000. We confirm your exact price after a free site survey.',
      },
      {
        q: 'Which DISCOMs do you work with in Delhi?',
        a: 'All four: BSES Rajdhani, BSES Yamuna, Tata Power-DDL (TPDDL) and NDMC. Your DISCOM is printed on your electricity bill, and we handle the net metering application and inspection with it for you.',
      },
      {
        q: 'Do you install outside South Delhi?',
        a: 'Yes. We are based in Sangam Vihar, South Delhi, and install across Delhi. One of our larger projects is a 15 kW installation in Jharoda Kalan, near Najafgarh in West Delhi.',
      },
      {
        q: 'Our building has more than one electricity connection. Can each one get a subsidy?',
        a: 'Each domestic connection applies for its own subsidy. In Jharoda Kalan we installed three 5 kW systems on one roof, one for each connection, and each received its own subsidy. Whether this works for your building depends on the roof space and the agreement of everyone who shares the roof, which we check during the survey.',
      },
      {
        q: 'How long does the whole process take?',
        a: 'Installation itself usually takes 1–2 days. For home systems up to 10 kW, DERC’s July 2026 rules give the DISCOM 10 days from the online acknowledgement to inspect, fit the net meter and connect you, and the subsidy is credited to your bank account about 45 days after commissioning and net metering.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chhatarpur farmhouses — backed by: Dera Mandi 6 kW farmhouse Google review,
  // proximity to the Sangam Vihar HQ, DLF Phase 1 pergola (elevated structures).
  {
    slug: 'chhatarpur-farmhouses',
    city: 'Chhatarpur',
    state: 'Delhi',
    region: 'delhi',
    discomShort: 'BSES Rajdhani',
    discomFull: 'BSES Rajdhani (BRPL)',
    h1: 'Solar for Farmhouses in Chhatarpur, Sainik Farms & Sultanpur',
    introTitle: 'Farmhouse Solar in South Delhi',
    subsidyTitle: 'Subsidy for Farmhouses',
    mapTitle: 'Farmhouse Areas We Cover',
    surveyCta: 'Book a free farmhouse survey',
    whatsappCta: 'WhatsApp us about your farmhouse',
    parent: { label: 'Delhi', href: '/service-areas/delhi' },
    breadcrumbLabel: 'Chhatarpur Farmhouses',
    testimonialAreas: ['Dera Mandi'],
    areaServedNames: ['Chhatarpur', 'Sainik Farms', 'Sultanpur', 'Westend Greens', 'Dera Mandi', 'Satbari', 'Gadaipur'],
    metaTitle: 'Farmhouse Solar in Chhatarpur & South Delhi',
    metaDescription:
      'Large on-grid and hybrid solar for farmhouses in Chhatarpur, Sainik Farms, Sultanpur and Westend Greens. Up to ₹1,56,000 subsidy on domestic connections. Free survey.',
    heroSubtitle:
      'Large on-grid and hybrid solar systems for farmhouses in Chhatarpur, Sainik Farms, Sultanpur, Westend Greens and Dera Mandi, installed from our office in nearby Sangam Vihar, with BSES Rajdhani net metering handled for you.',
    subsidyMax: '₹1,56,000',
    localities: [
      'Chhatarpur',
      'Sainik Farms',
      'Sultanpur',
      'Westend Greens',
      'Dera Mandi',
      'Satbari',
      'Gadaipur',
      'Mandi Village',
      'Asola',
      'Fatehpur Beri',
      'Rajokri',
    ],
    intro: [
      'The farmhouse belt around Chhatarpur, Sainik Farms and Sultanpur is a short drive from our office in Sangam Vihar, so site surveys, installation and the three maintenance visits a year are easy to schedule. Our founder, Mayank Kaushik, personally oversees every installation.',
      'Farmhouses usually need more than a standard home system. Lawns and borewell pumps, several air conditioners, guest blocks and outdoor lighting push monthly units well past a typical house, which often means a 10 kW or larger system, planned around where the panels can actually go: the main roof, an outbuilding, or an elevated structure that keeps the terrace usable.',
      'We installed a 6 kW system at a farmhouse in Dera Mandi. The owner’s Google review: “The process was smooth and the staff was well-experienced.”',
    ],
    subsidyNote: [
      'The PM Surya Ghar and Delhi state subsidies are for residential (domestic) electricity connections. If your farmhouse is billed on a domestic connection, it qualifies like any Delhi home: up to ₹78,000 central plus up to ₹78,000 Delhi state subsidy, ₹1,56,000 in total, for a 3 kW or larger system.',
      'If the connection is billed in a non-domestic or agricultural category, the residential subsidy does not apply, and the system pays back through bill savings alone. We check the category on your bill before we quote, so you know the exact subsidy upfront.',
      'The subsidy is calculated on the first 3 kW, so a 10 kW farmhouse system gets the same maximum as a 3 kW home; the rest of the system pays for itself through bill savings.',
    ],
    sections: [
      {
        title: 'Planning Solar for a Farmhouse',
        subtitle: 'What we look at during the free survey.',
        bullets: [
          {
            title: 'Size from your real bills',
            text: 'We look at your bills across the year, including the summer peaks from air conditioners and borewell pumps, before recommending a size. In Delhi each kW generates about 120 units a month, so a farmhouse using 1,200 units a month needs around 10 kW.',
          },
          {
            title: '3-phase supply',
            text: 'Farmhouses usually have a 3-phase connection. Larger systems use a 3-phase inverter, so generation is spread across all three phases.',
          },
          {
            title: 'Battery backup',
            text: 'An on-grid system switches off during a power cut for safety. A hybrid system with a battery keeps essentials such as lights, fans, Wi-Fi, CCTV and the fridge running, and can reduce how often the generator starts.',
          },
          {
            title: 'Where the panels go',
            text: 'On the main roof, an outbuilding, or an elevated or pergola structure that keeps the terrace usable. Pergolas and elevated structures are quoted after the survey; see our 10 kW solar pergola in DLF Phase 1 on the Our Work page.',
          },
          {
            title: 'Upkeep in open surroundings',
            text: 'Open land around a farmhouse means more dust on the panels. Every installation includes 5 years of free maintenance with 3 visits a year, covering cleaning and a system health check.',
          },
        ],
      },
    ],
    related: [
      {
        label: 'Solar across Delhi',
        href: '/service-areas/delhi',
        text: 'Subsidy, DISCOMs and prices for every part of Delhi.',
      },
      {
        label: 'Our work',
        href: '/our-work',
        text: 'Our 10 kW solar pergola in DLF Phase 1 and other real installations.',
      },
    ],
    mapQuery: 'Chhatarpur, New Delhi',
    office: delhiOffice,
    faqs: [
      {
        q: 'Does a farmhouse get the PM Surya Ghar subsidy?',
        a: 'Yes, if the farmhouse is on a domestic (residential) electricity connection: up to ₹78,000 central plus up to ₹78,000 Delhi state subsidy for a 3 kW or larger system. Connections billed in a non-domestic or agricultural category do not get the residential subsidy. We check your bill before quoting.',
      },
      {
        q: 'What size solar system does a farmhouse need?',
        a: 'It depends on your bills. Each kW generates about 120 units a month in Delhi, so a farmhouse using 1,200 units a month needs around 10 kW. We size the system from your actual bills during the free survey.',
      },
      {
        q: 'What does a 10 kW solar system cost in Delhi?',
        a: 'Our 10 kW on-grid system in Delhi starts at ₹5,10,000 including GST (December 2026), about ₹3,54,000 after the maximum ₹1,56,000 subsidy if your farmhouse is on a domestic connection. Larger systems, hybrid batteries and elevated structures are quoted after a site survey.',
      },
      {
        q: 'Will solar keep my farmhouse running during a power cut?',
        a: 'An on-grid system switches off during a power cut, as safety rules require. For backup you need a hybrid system with a battery, which keeps chosen essentials running. We size the battery to the loads you want covered.',
      },
      {
        q: 'Which DISCOM handles net metering for Chhatarpur farmhouses?',
        a: 'Most of the South Delhi farmhouse belt, including Chhatarpur, Sainik Farms and Sultanpur, is served by BSES Rajdhani. Your DISCOM is printed on your bill, and we handle the net metering application and inspection for you.',
      },
      {
        q: 'Do you cover Sainik Farms, Sultanpur and Westend Greens?',
        a: 'Yes. We cover the farmhouse areas of South Delhi, including Chhatarpur, Sainik Farms, Sultanpur, Westend Greens, Dera Mandi, Satbari, Gadaipur, Asola and Fatehpur Beri, from our office in Sangam Vihar.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // South Delhi — backed by: HQ in Sangam Vihar, Sangam Vihar 3 kW photo (raised frame),
  // South Extension 4 kW and Saket Google reviews. Angle: larger premium homes.
  {
    slug: 'south-delhi',
    city: 'South Delhi',
    state: 'Delhi',
    region: 'delhi',
    discomShort: 'BSES Rajdhani',
    discomFull: 'BSES Rajdhani (BRPL)',
    metaTitle: 'Solar Installation in South Delhi: GK & Saket',
    metaDescription:
      'Rooftop solar for South Delhi homes in GK, Saket, Vasant Vihar and Defence Colony, from our Sangam Vihar office. Up to ₹1,56,000 subsidy and raised frames that keep your terrace usable.',
    heroSubtitle:
      'Rooftop solar for homes in Greater Kailash, Saket, Vasant Vihar, Defence Colony and across South Delhi, installed from our office in Sangam Vihar. Up to ₹1,56,000 subsidy, with BSES Rajdhani net metering handled for you.',
    subsidyMax: '₹1,56,000',
    subsidyTitle: 'Solar Subsidy in South Delhi',
    whatsappCta: 'WhatsApp us your colony',
    surveyCta: 'Book my free survey in South Delhi',
    parent: { label: 'Delhi', href: '/service-areas/delhi' },
    projectIds: ['sangam-vihar-3kw'],
    testimonialAreas: ['South Extension', 'Saket', 'Sangam Vihar'],
    areaServedNames: ['South Delhi', 'Greater Kailash', 'Saket', 'Vasant Vihar', 'Defence Colony', 'South Extension', 'Hauz Khas'],
    localities: [
      'Greater Kailash',
      'Saket',
      'Vasant Vihar',
      'Vasant Kunj',
      'Defence Colony',
      'South Extension',
      'Hauz Khas',
      'Malviya Nagar',
      'Sheikh Sarai',
      'Chittaranjan Park',
      'Kalkaji',
      'Sangam Vihar',
    ],
    intro: [
      'Raytrix Energy is based in Sangam Vihar, so South Delhi is our home ground: site surveys, installation and the three maintenance visits a year are a short drive away. Our founder, Mayank Kaushik, personally oversees every installation. Homeowners in South Extension and Saket have reviewed our work on Google, including a 4 kW system in South Extension where the subsidy arrived on time.',
      'Larger South Delhi homes often use far more than 3 kW worth of electricity, with several air conditioners running through the summer. The subsidy is calculated on the first 3 kW, so for these homes the real return comes from bill savings, and a 5 or 10 kW system usually makes more sense than the subsidy minimum.',
      'Many families don’t want to give up their terrace to panels. A raised frame or solar pergola, 8.5–10 ft high, puts the panels overhead and keeps the space usable underneath. Our Sangam Vihar installation is built exactly this way.',
    ],
    subsidyNote: [
      'A South Delhi home installing 3 kW or more on a domestic connection qualifies for up to ₹78,000 central subsidy under PM Surya Ghar plus up to ₹78,000 Delhi state subsidy: up to ₹1,56,000 in total, including homes that use more than 400 units a month.',
      'The subsidy is the same for a 3 kW and a 10 kW system, so on a larger home it covers a smaller share of the cost; the rest pays back through bill savings. Hybrid systems with a battery qualify too. The subsidy is credited about 45 days after commissioning and net metering.',
    ],
    sections: [
      {
        title: 'What South Delhi Homeowners Ask For',
        subtitle: 'The choices we help you make during the free survey.',
        bullets: [
          {
            title: 'Keep the terrace usable',
            text: 'A raised frame or solar pergola, 8.5–10 ft high, so the terrace stays usable for sitting, drying clothes or plants. Raising bifacial panels also lets more reflected light reach their back side.',
          },
          {
            title: 'Size for your bills, not the subsidy',
            text: 'We look at your bills across the year, including summer AC peaks. Each kW generates about 120 units a month in Delhi, so a home using 600 units a month needs around 5 kW.',
          },
          {
            title: 'Backup during power cuts',
            text: 'An on-grid system switches off during a power cut. A hybrid system with a battery keeps lights, fans, Wi-Fi and the fridge running, and still qualifies for the subsidy.',
          },
          {
            title: 'Premium components',
            text: 'Adani or Waaree TOPCon bifacial panels with a 30-year warranty, a 10-year inverter warranty and 5 years of free maintenance with every system.',
          },
        ],
      },
    ],
    related: [
      {
        label: 'Solar across Delhi',
        href: '/service-areas/delhi',
        text: 'Subsidy, DISCOMs and prices for every part of Delhi.',
      },
      {
        label: 'Solar pergolas',
        href: '/services/solar-pergola',
        text: 'Raised solar structures that keep your terrace usable.',
      },
      {
        label: 'Farmhouse solar in Chhatarpur',
        href: '/service-areas/chhatarpur-farmhouses',
        text: 'Large on-grid and hybrid systems for South Delhi farmhouses.',
      },
    ],
    mapQuery: 'South Delhi, New Delhi',
    mapTitle: 'Serving All of South Delhi from Sangam Vihar',
    office: delhiOffice,
    faqs: [
      {
        q: 'Do you install solar in Greater Kailash, Saket and Vasant Vihar?',
        a: 'Yes. We install across South Delhi, including Greater Kailash, Saket, Vasant Vihar, Vasant Kunj, Defence Colony, South Extension, Hauz Khas, Malviya Nagar and Chittaranjan Park, from our office in Sangam Vihar.',
      },
      {
        q: 'Can I keep using my terrace after installing solar?',
        a: 'Yes. We can mount the panels on a raised frame or solar pergola 8.5–10 ft high, so the terrace stays usable underneath. Our Sangam Vihar installation is built this way. Raised structures are quoted after a site survey.',
      },
      {
        q: 'Is solar worth it for a large home if the subsidy stops at 3 kW?',
        a: 'Usually, yes. The subsidy covers up to ₹1,56,000 on the first 3 kW, and the remaining capacity pays back through lower bills. Larger homes with high summer bills often see the biggest savings in rupees.',
      },
      {
        q: 'What does a 5 kW system cost in South Delhi?',
        a: 'Our 5 kW on-grid system in Delhi starts at ₹2,95,000 including GST (December 2026), about ₹1,39,000 after the maximum ₹1,56,000 subsidy. A 10 kW system starts at ₹5,10,000. We confirm your exact price after a free site survey.',
      },
      {
        q: 'Which DISCOM handles net metering in South Delhi?',
        a: 'Most of South Delhi is served by BSES Rajdhani. Your DISCOM is printed on your bill, and we handle the net metering application and inspection with it for you.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // West Delhi — backed by: Jharoda Kalan 15 kW (3 × 5 kW) photo and project.
  // Angle: one roof, several floors/connections, each with its own subsidy.
  {
    slug: 'west-delhi',
    city: 'West Delhi',
    state: 'Delhi',
    region: 'delhi',
    discomShort: 'BSES Rajdhani',
    discomFull: 'BSES Rajdhani (BRPL)',
    h1: 'Solar Panel Installation in West Delhi & Najafgarh',
    metaTitle: 'Solar Installation in Najafgarh & West Delhi',
    metaDescription:
      'Rooftop solar in Najafgarh, Dwarka, Jharoda Kalan and West Delhi. Separate systems for each floor’s connection, each with its own subsidy of up to ₹1,56,000. Free site survey.',
    heroSubtitle:
      'Rooftop solar for homes in Najafgarh, Dwarka, Jharoda Kalan and across West Delhi, including multi-floor homes where each floor has its own connection and its own subsidy. BSES Rajdhani net metering handled for you.',
    subsidyMax: '₹1,56,000',
    subsidyTitle: 'Subsidy for Each Connection',
    whatsappCta: 'WhatsApp us your locality',
    parent: { label: 'Delhi', href: '/service-areas/delhi' },
    projectIds: ['jharoda-kalan-3x5kw'],
    testimonialAreas: [],
    areaServedNames: ['West Delhi', 'Najafgarh', 'Dwarka', 'Jharoda Kalan', 'Uttam Nagar', 'Janakpuri'],
    localities: [
      'Najafgarh',
      'Jharoda Kalan',
      'Dwarka',
      'Uttam Nagar',
      'Janakpuri',
      'Vikaspuri',
      'Kakrola',
      'Chhawla',
      'Dichaon Kalan',
      'Goyla Dairy',
    ],
    intro: [
      'In Jharoda Kalan, near Najafgarh, we installed 15 kW of rooftop solar on a single roof: three separate 5 kW systems, one for each floor. Each floor has its own electricity connection, so each system was net-metered on its own and each connection received its own subsidy.',
      'Many West Delhi homes are built the same way, with the family spread across several floors and a separate meter for each. Instead of one system on one connection, each floor can have its own system and claim its own subsidy of up to ₹1,56,000, as long as the roof has space for all of them and everyone who shares it agrees.',
      'We are based in Sangam Vihar and install across West Delhi, from Najafgarh and Jharoda Kalan to Dwarka, Uttam Nagar and Janakpuri. Our founder, Mayank Kaushik, personally oversees every installation.',
    ],
    subsidyNote: [
      'Each domestic connection can apply for its own subsidy: up to ₹78,000 central subsidy under PM Surya Ghar plus up to ₹78,000 Delhi state subsidy, up to ₹1,56,000 per connection for a 3 kW or larger system.',
      'At Jharoda Kalan that meant three separate applications for three 5 kW systems, one per floor. Each subsidy is credited to the account holder of that connection about 45 days after commissioning and net metering.',
    ],
    sections: [
      {
        title: 'Solar for Multi-Floor Homes',
        subtitle: 'How one roof can carry a system for every floor.',
        bullets: [
          {
            title: 'One system per connection',
            text: 'Each floor’s system connects to that floor’s meter, so each connection is net-metered separately and each bill comes down on its own.',
          },
          {
            title: 'Roof space',
            text: 'A 5 kW system needs roughly the space of 8–9 of our 605–630 W panels. We map the roof during the survey to see how many systems fit, including on a raised frame if the roof is crowded.',
          },
          {
            title: 'Agreement on the roof',
            text: 'When several families share a roof, everyone needs to agree on where each system goes. We plan the layout with all of you before we start.',
          },
          {
            title: 'Separate paperwork',
            text: 'Each connection needs its own net metering and subsidy application. We file and follow up on all of them.',
          },
        ],
      },
    ],
    related: [
      {
        label: 'Solar across Delhi',
        href: '/service-areas/delhi',
        text: 'Subsidy, DISCOMs and prices for every part of Delhi.',
      },
      {
        label: 'BSES net metering, step by step',
        href: '/blog/bses-net-metering-process-delhi',
        text: 'What happens between installation and your first net-metered bill.',
      },
      {
        label: 'Our work',
        href: '/our-work',
        text: 'Photos of the Jharoda Kalan installation and our other projects.',
      },
    ],
    mapQuery: 'Najafgarh, New Delhi',
    mapTitle: 'Areas We Cover in West Delhi',
    office: delhiOffice,
    faqs: [
      {
        q: 'Our house has a separate connection on each floor. Can each floor get a subsidy?',
        a: 'Yes. Each domestic connection applies for its own subsidy of up to ₹1,56,000 for a 3 kW or larger system. In Jharoda Kalan we installed three 5 kW systems on one roof, one per floor, and each connection received its own subsidy.',
      },
      {
        q: 'Is there enough roof space for more than one system?',
        a: 'It depends on the roof. A 5 kW system needs roughly 8–9 of our 605–630 W panels. We map your roof during the free survey and tell you how many systems fit, including on a raised frame if needed.',
      },
      {
        q: 'Do you install in Najafgarh and Dwarka?',
        a: 'Yes. We install across West Delhi, including Najafgarh, Jharoda Kalan, Dwarka, Uttam Nagar, Janakpuri, Vikaspuri, Kakrola and Chhawla.',
      },
      {
        q: 'What does it cost per floor?',
        a: 'Our 3 kW on-grid system in Delhi starts at ₹1,95,000 including GST (December 2026), about ₹39,000 after the full subsidy, and a 5 kW system starts at ₹2,95,000. Each floor’s system is priced separately and gets its own subsidy.',
      },
      {
        q: 'Which DISCOM handles net metering in West Delhi?',
        a: 'Most of West Delhi, including Najafgarh and Dwarka, is served by BSES Rajdhani. Your DISCOM is printed on your bill, and we handle every net metering application for you.',
      },
    ],
  },
];

export function getServiceArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((a) => a.slug === slug);
}
