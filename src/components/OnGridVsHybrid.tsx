import Link from 'next/link';
import { ArrowRight, BatteryCharging, MessageCircle, PlugZap } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import {
  PRICE_DATE_LABEL,
  faridabadHybrid5kW as hybrid,
  faridabadHybridSubsidy,
  priceAfterSubsidy,
  pricePackages,
  subsidyFor,
} from '@/data/pricing';
import { CONSTANTS } from '@/lib/calculator';
import { formatCurrency } from '@/lib/format';
import { whatsappHref } from '@/lib/whatsapp';

// Faridabad 5 kW on-grid vs hybrid worked example (Step D, docs/SEO-PLAN.md).
// Every number comes from src/data/pricing.ts and the calculator constants, so a price
// change in January 2027 flows through here automatically.

const onGrid = pricePackages.find((p) => p.id === '5kw-on-grid')!;

function yearsLabel(years: number): string {
  return `about ${(Math.round(years * 2) / 2).toLocaleString('en-IN')} years`;
}

export default function OnGridVsHybrid() {
  const monthlyUnits = onGrid.sizeKW * CONSTANTS.UNITS_PER_KW_PER_MONTH;
  const annualSavings = monthlyUnits * 12 * CONSTANTS.ELECTRICITY_RATE_BY_AREA.faridabad;

  const onGridNet = priceAfterSubsidy(onGrid, 'haryana');
  const hybridNet = hybrid.price - faridabadHybridSubsidy;
  const extraForBackup = hybridNet - onGridNet;

  // Backup estimates: usable capacity, less ~10% for inverter losses, rounded down.
  const backupHours = (loadW: number) => Math.floor((hybrid.batteryUsableKWh * 0.9 * 1000) / loadW);

  const rows: { label: string; onGrid: string; hybrid: string }[] = [
    {
      label: `Price (GST included, ${PRICE_DATE_LABEL})`,
      onGrid: formatCurrency(onGrid.prices.haryana),
      hybrid: formatCurrency(hybrid.price),
    },
    {
      label: 'PM Surya Ghar subsidy',
      onGrid: `−${formatCurrency(subsidyFor(onGrid, 'haryana'))}`,
      hybrid: `−${formatCurrency(faridabadHybridSubsidy)}`,
    },
    {
      label: 'You pay after subsidy',
      onGrid: formatCurrency(onGridNet),
      hybrid: formatCurrency(hybridNet),
    },
    {
      label: 'Solar generation',
      onGrid: `About ${monthlyUnits} units a month`,
      hybrid: `About ${monthlyUnits} units a month`,
    },
    {
      label: 'Bill savings (estimate)',
      onGrid: `About ${formatCurrency(Math.round(annualSavings / 1000) * 1000)} a year`,
      hybrid: 'About the same',
    },
    {
      label: 'Payback on bill savings',
      onGrid: yearsLabel(onGridNet / annualSavings),
      hybrid: yearsLabel(hybridNet / annualSavings),
    },
    {
      label: 'During a power cut',
      onGrid: 'Switches off. Grid-connected systems must shut down when DHBVN supply fails, for line workers’ safety',
      hybrid: 'Keeps your chosen circuits running from the battery, and solar recharges it during the day',
    },
    {
      label: 'Battery',
      onGrid: 'None',
      hybrid: `${hybrid.battery}, about ${hybrid.batteryUsableKWh} kWh usable`,
    },
  ];

  return (
    <SectionWrapper>
      <SectionHeading
        title="5 kW On-Grid or Hybrid? A Faridabad Example"
        subtitle="Same panels, same subsidy, same bill savings. The difference is what happens when the power goes."
      />
      <div className="mx-auto max-w-4xl">
        <div className="overflow-x-auto rounded-2xl bg-bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-4 font-heading font-bold text-text" scope="col">
                  <span className="sr-only">Compare</span>
                </th>
                <th className="p-4 font-heading font-bold text-text" scope="col">
                  <span className="inline-flex items-center gap-2">
                    <PlugZap className="h-5 w-5 text-primary" />
                    {onGrid.name}
                  </span>
                </th>
                <th className="p-4 font-heading font-bold text-text" scope="col">
                  <span className="inline-flex items-center gap-2">
                    <BatteryCharging className="h-5 w-5 text-accent" />
                    {hybrid.name}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-gray-100 align-top last:border-0">
                  <th className="p-4 font-medium text-text" scope="row">
                    {row.label}
                  </th>
                  <td className="p-4 text-text-light">{row.onGrid}</td>
                  <td className="p-4 text-text-light">{row.hybrid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-bg-white p-5 shadow-sm">
            <h3 className="font-heading text-base font-bold text-text">How long does the battery last?</h3>
            <ul className="mt-2 space-y-1 text-sm text-text-light">
              <li>
                <span className="font-semibold text-text">About {backupHours(500)} hours</span> at 500 W: fans,
                lights, Wi-Fi, TV and the fridge.
              </li>
              <li>
                <span className="font-semibold text-text">About {backupHours(1000)} hours</span> at 1 kW, for
                example one 1-ton inverter AC.
              </li>
            </ul>
            <p className="mt-2 text-xs text-text-light">
              Estimates for a full battery at night. In daytime cuts, solar powers the house and tops up the battery.
            </p>
          </div>
          <div className="rounded-2xl bg-bg-white p-5 shadow-sm">
            <h3 className="font-heading text-base font-bold text-text">Which should you choose?</h3>
            <p className="mt-2 text-sm text-text-light">
              <span className="font-semibold text-text">On-grid</span> if power cuts are rare where you live: it is
              the fastest payback. <span className="font-semibold text-text">Hybrid</span> if cuts are a regular part
              of summer, or you already run an inverter and battery and want solar to replace it. The extra{' '}
              {formatCurrency(extraForBackup)} buys backup, not extra savings.
            </p>
          </div>
        </div>

        <div
          data-track-location="faridabad_hybrid_comparison"
          className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
        >
          <a
            href={whatsappHref(
              "Hi, I'm in Faridabad and comparing 5 kW on-grid and hybrid solar. My monthly units are about: "
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#1da851]"
          >
            <MessageCircle className="h-5 w-5" />
            Ask which suits your home
          </a>
          <Link
            href="/pricing#haryana"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-light"
          >
            All Haryana prices
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-4 text-center text-xs text-text-light">
          Starting prices for {PRICE_DATE_LABEL}, confirmed after a free site survey. Savings use about{' '}
          {CONSTANTS.UNITS_PER_KW_PER_MONTH} units per kW a month and ₹{CONSTANTS.ELECTRICITY_RATE_BY_AREA.faridabad}{' '}
          per unit; your bill and roof decide the real figure.
        </p>
      </div>
    </SectionWrapper>
  );
}
