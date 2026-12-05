import { calculateCentralSubsidy, calculateStateSubsidy } from '@/lib/calculator';

// Published starting prices — GST-inclusive, December 2026 (confirmed by the founder, 5 Dec 2026).
// ⚠️ Haryana prices are valid until 31 Dec 2026 only: from that date net metering requires
// DCR panels, so Haryana prices must be updated in January 2027 (see docs/SEO-PLAN.md §9).
// Internal note: do NOT publish any explanation of the Delhi/Haryana price difference.
// Prices are also written out by hand in: src/content/blog/3kw-solar-panel-price-delhi-2026.mdx,
// src/content/blog/5kw-solar-panel-price-delhi-2026.mdx, src/content/blog/delhi-solar-savings-guide.mdx,
// src/content/blog/on-grid-vs-off-grid-vs-hybrid.mdx, the /pricing meta description and the Faridabad/Gurgaon FAQs
// in src/data/service-areas.ts.
// Update those too when prices change.

export type PriceRegion = 'delhi' | 'haryana';

export const PRICE_DATE_LABEL = 'December 2026';
export const PRICE_VALID_FROM = '2026-12-01';
export const PRICE_VALID_UNTIL = '2026-12-31';

export interface PricePackage {
  id: string;
  name: string;
  sizeKW: number;
  type: 'on-grid' | 'hybrid';
  /** Battery included with hybrid packages. */
  battery?: string;
  /** Who this size suits, in plain words. */
  bestFor: string;
  prices: Record<PriceRegion, number>;
}

export const pricePackages: PricePackage[] = [
  {
    id: '3kw-on-grid',
    name: '3 kW On-Grid',
    sizeKW: 3,
    type: 'on-grid',
    bestFor: 'Most 2–3 BHK homes using around 300–400 units a month',
    prices: { delhi: 195000, haryana: 180000 },
  },
  {
    id: '3kw-hybrid',
    name: '3 kW Hybrid',
    sizeKW: 3,
    type: 'hybrid',
    battery: '3 kWh battery',
    bestFor: 'Homes that want essentials — lights, fans, Wi-Fi, fridge — running during power cuts',
    prices: { delhi: 270000, haryana: 250000 },
  },
  {
    id: '5kw-on-grid',
    name: '5 kW On-Grid',
    sizeKW: 5,
    type: 'on-grid',
    bestFor: 'Larger homes using around 500–650 units a month, running 2–3 ACs',
    prices: { delhi: 295000, haryana: 260000 },
  },
  {
    id: '10kw-on-grid',
    name: '10 kW On-Grid',
    sizeKW: 10,
    type: 'on-grid',
    bestFor: 'Villas, independent floors and farmhouses using 1,000+ units a month',
    prices: { delhi: 510000, haryana: 380000 },
  },
];

/**
 * Faridabad-only package, shown in the on-grid vs hybrid comparison on the Faridabad page.
 * Confirmed by the founder (5 Dec 2026): ₹4,25,000 GST-inclusive with a Deye lithium battery (5 kWh).
 * Kept out of `pricePackages` because there is no published Delhi price for it.
 * ⚠️ A Haryana price: valid until PRICE_VALID_UNTIL, review in January 2027 with the others.
 */
export const faridabadHybrid5kW = {
  id: '5kw-hybrid-faridabad',
  name: '5 kW Hybrid',
  sizeKW: 5,
  type: 'hybrid',
  battery: 'Deye 5 kWh lithium battery',
  /** Nominal 5 kWh, about 90% usable. */
  batteryUsableKWh: 4.5,
  bestFor: 'Larger Faridabad homes that want lights, fans, Wi-Fi and the fridge running through power cuts',
  /** Haryana (Faridabad) price, GST included. */
  price: 425000,
} as const;

/** Subsidy for the Faridabad hybrid: central PM Surya Ghar only (no Delhi state subsidy in Haryana). */
export const faridabadHybridSubsidy = calculateCentralSubsidy(faridabadHybrid5kW.sizeKW, 'residential');

export const regionLabels: Record<PriceRegion, { name: string; discoms: string; subsidyLabel: string }> = {
  delhi: {
    name: 'Delhi',
    discoms: 'BSES Rajdhani, BSES Yamuna, TPDDL or NDMC',
    subsidyLabel: 'Central + Delhi state subsidy (up to ₹1,56,000)',
  },
  haryana: {
    name: 'Haryana',
    discoms: 'DHBVN or UHBVN — including Faridabad, Gurgaon and Palwal',
    subsidyLabel: 'Central PM Surya Ghar subsidy (up to ₹78,000)',
  },
};

/** Residential subsidy for a package, using the same rules as the calculator. */
export function subsidyFor(pkg: PricePackage, region: PriceRegion): number {
  const area = region === 'delhi' ? 'south-delhi' : 'faridabad';
  return (
    calculateCentralSubsidy(pkg.sizeKW, 'residential') +
    calculateStateSubsidy(pkg.sizeKW, area, 'residential')
  );
}

export function priceAfterSubsidy(pkg: PricePackage, region: PriceRegion): number {
  return pkg.prices[region] - subsidyFor(pkg, region);
}

/** Approximate monthly generation (~120 units per kW in Delhi-NCR). */
export function monthlyUnits(pkg: PricePackage): number {
  return pkg.sizeKW * 120;
}

export const includedInEveryPrice = [
  'Adani or Waaree TOPCon bifacial panels (605–630 W)',
  'Inverter from Deye, Havells, UTL, Microtek, Trontek or Involtics',
  'Galvanised mounting structure',
  'Polycab wiring',
  '3 earthings: AC earthing, DC earthing and lightning arrester',
  'Net metering application, including any DISCOM fee',
  'Complete PM Surya Ghar (and Delhi state) subsidy paperwork',
  '5 years of free maintenance (AMC) — 3 visits a year',
];

export const warrantySummary = [
  { item: 'Solar panels', term: '30 years' },
  { item: 'Inverter', term: '10 years' },
  { item: 'Battery (hybrid)', term: '5 or 10 years, depending on model' },
  { item: 'Maintenance (AMC)', term: '5 years included' },
];
