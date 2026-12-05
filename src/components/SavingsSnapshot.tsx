import { Wallet, Zap, IndianRupee, Sun } from 'lucide-react';
import CTAButton from './CTAButton';
import { pricePackages, priceAfterSubsidy, subsidyFor } from '@/data/pricing';
import { formatCurrency } from '@/lib/format';

// A Delhi 3 kW on-grid home, from the published price list (src/data/pricing.ts).
// Savings: 360 units/month × ₹7 (Delhi tariff, same assumption as the calculator). No GBI —
// it was discontinued for new homes by the Delhi Solar Policy Second Amendment (Sept 2026).
const pkg = pricePackages.find((p) => p.id === '3kw-on-grid')!;
const annualSavings = pkg.sizeKW * 120 * 12 * 7;
const yourCost = priceAfterSubsidy(pkg, 'delhi');
const paybackMonths = Math.round(yourCost / (annualSavings / 12));

const stats = [
  { icon: IndianRupee, label: 'Subsidy (Central + State)', value: `Up to ${formatCurrency(subsidyFor(pkg, 'delhi'))}` },
  { icon: Wallet, label: 'Your Cost After Subsidy', value: `~${formatCurrency(yourCost)}` },
  { icon: Zap, label: 'Annual Bill Savings', value: `~${formatCurrency(Math.round(annualSavings / 1000) * 1000)}/yr` },
  { icon: Sun, label: 'Payback Period', value: `~${paybackMonths} months` },
];

export default function SavingsSnapshot() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="overflow-hidden rounded-2xl bg-bg-white shadow-lg">
        {/* Header */}
        <div className="bg-primary px-6 py-5 text-center">
          <h3 className="font-heading text-xl font-bold text-text-inverse sm:text-2xl">
            A typical 3KW system in Delhi saves you
          </h3>
          <p className="mt-1 text-3xl font-bold text-secondary sm:text-4xl">
            ~{formatCurrency(Math.round(annualSavings / 1000) * 1000)}/year
          </p>
          <p className="mt-1 text-sm text-gray-300">on electricity bills</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4 p-6 sm:gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                <stat.icon className="h-5 w-5 text-accent" />
              </div>
              <p className="text-lg font-bold text-text sm:text-xl">{stat.value}</p>
              <p className="mt-0.5 text-xs text-text-light sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="border-t border-gray-100 px-6 py-4 text-center">
          <CTAButton
            text="Calculate Your Exact Savings"
            href="/solar-calculator"
            variant="primary"
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    </div>
  );
}
