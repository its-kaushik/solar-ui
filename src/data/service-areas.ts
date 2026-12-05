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
  /** Review `area` substrings to show; defaults to [city]. */
  testimonialAreas?: string[];
  /** schema.org areaServed names (Place); defaults to the city. */
  areaServedNames?: string[];
  /** Which DISCOM serves which part of the area (Delhi hub). */
  discomTable?: { discom: string; areas: string }[];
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
      'One honest clarification: the additional Delhi state subsidy (up to ₹78,000) and the Delhi Generation-Based Incentive apply only to Delhi connections (BSES, TPDDL or NDMC), not in Haryana. So a Faridabad home qualifies for up to ₹78,000 central subsidy rather than the ₹1,56,000 combined figure quoted for Delhi. (BPL households using under 2,400 units a year may get an extra ₹50,000 from the Haryana government.) We confirm the exact amount for your system upfront — no surprises.',
    ],
    mapQuery: faridabadOffice.mapQuery,
    office: faridabadOffice,
    faqs: [
      {
        q: 'Do you have an office in Faridabad?',
        a: `Yes. Our Faridabad office is at ${faridabadOffice.fullAddress}. You are welcome to visit, or book a free site survey and we will come to you.`,
      },
      {
        q: 'Do I get a solar subsidy in Faridabad?',
        a: 'Yes. Faridabad homes qualify for the central PM Surya Ghar subsidy of up to ₹78,000 for a 3 kW or larger residential system. The Delhi state subsidy and GBI are Delhi-only, so for most homes the benefit here is the central subsidy of up to ₹78,000. BPL households using under 2,400 units a year may get an extra ₹50,000 from the Haryana government.',
      },
      {
        q: 'Which DISCOM handles net metering in Faridabad?',
        a: 'Faridabad is served by Dakshin Haryana Bijli Vitran Nigam (DHBVN). Your net-metering feasibility approval, bi-directional meter, and inspection are all processed through DHBVN, and we manage that paperwork for you.',
      },
      {
        q: 'How much does a solar system cost in Faridabad?',
        a: 'Our 3 kW on-grid system for Faridabad homes starts at ₹1,80,000 including GST (December 2026) — about ₹1,02,000 after the ₹78,000 central subsidy. A 5 kW system starts at ₹2,60,000. Your exact price depends on your roof, so we confirm it after a free site survey, and we can help arrange a solar loan for the balance. All sizes are listed on our pricing page.',
      },
      {
        q: 'Which areas of Faridabad do you cover?',
        a: 'We install across Faridabad, including NIT Faridabad, Greater Faridabad (Neharpar), Sectors 15–89, Ballabgarh, Surajkund, and Old Faridabad. If you are unsure about your area, send us your location on WhatsApp and we will confirm.',
      },
      {
        q: 'How long does the whole process take?',
        a: 'The physical installation usually takes 1–2 days. Net metering and DHBVN approval typically follow over a few weeks, and the subsidy is credited to your bank account about 45 days after commissioning and net metering.',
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
      'Rooftop solar for Gurgaon (Gurugram) homes with up to ₹78,000 central subsidy — DHBVN net metering, PM Surya Ghar paperwork, and installation handled end to end.',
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
    ],
    subsidyNote: [
      'Gurgaon homeowners are eligible for the central PM Surya Ghar Muft Bijli Yojana subsidy of up to ₹78,000 for a 3 kW or larger residential system — ₹30,000 per kW for the first 2 kW plus ₹18,000 for the third kW. It is a national scheme, filed on the national portal with DHBVN as your DISCOM, and applies in Haryana just as it does across India.',
      'To be clear: because Gurgaon is in Haryana and not served by a Delhi DISCOM, the extra Delhi state subsidy and the Delhi GBI do not apply — your home qualifies for up to ₹78,000 central subsidy, not the ₹1,56,000 Delhi figure. (BPL households using under 2,400 units a year may get an extra ₹50,000 from the Haryana government.) We confirm the exact amount for your roof before you commit.',
    ],
    mapQuery: 'Gurgaon, Haryana',
    faqs: [
      {
        q: 'Do I get a solar subsidy in Gurgaon?',
        a: 'Yes. Gurgaon (Gurugram) homes qualify for the central PM Surya Ghar subsidy of up to ₹78,000 for a 3 kW or larger residential system. The Delhi state subsidy and GBI are Delhi-only and do not apply in Haryana, so for most homes the benefit is the central subsidy of up to ₹78,000. BPL households using under 2,400 units a year may get an extra ₹50,000 from the Haryana government.',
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
        a: 'Installation itself is usually 1–2 days. Net metering and DHBVN approval follow over a few weeks, and the subsidy is credited to your bank account about 45 days after commissioning and net metering.',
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
        areas: 'South and West Delhi: Saket, Greater Kailash, Vasant Kunj, Chhatarpur, Sangam Vihar, Dwarka, Janakpuri, Najafgarh',
      },
      {
        discom: 'BSES Yamuna (BYPL)',
        areas: 'East and Central Delhi: Mayur Vihar, Preet Vihar, Laxmi Nagar, Shahdara, Chandni Chowk',
      },
      {
        discom: 'Tata Power-DDL (TPDDL)',
        areas: 'North and North-West Delhi: Rohini, Pitampura, Model Town, Shalimar Bagh, Narela',
      },
      {
        discom: 'NDMC',
        areas: 'The New Delhi Municipal Council area: Connaught Place, Chanakyapuri, Golf Links',
      },
    ],
    related: [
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
        label: 'Delhi state subsidy & GBI',
        href: '/subsidy-guide/delhi-state-subsidy',
        text: 'How the Delhi top-up subsidy and generation-based incentive work.',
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
        a: 'Installation itself usually takes 1–2 days. Net metering approval and the meter change follow over a few weeks, and the subsidy is credited to your bank account about 45 days after commissioning and net metering.',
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
];

export function getServiceArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((a) => a.slug === slug);
}
