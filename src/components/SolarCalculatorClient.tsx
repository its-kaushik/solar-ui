'use client';

import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import SectionHeading from '@/components/SectionHeading';
import CalculatorForm from '@/components/CalculatorForm';
import CalculatorResults from '@/components/CalculatorResults';
import { calculate } from '@/lib/calculator';
import { trackCalculatorUsed } from '@/lib/analytics';
import type { CalculatorInput, CalculatorResult } from '@/types';

export default function SolarCalculatorClient() {
  const [calculation, setCalculation] = useState<{
    input: CalculatorInput;
    result: CalculatorResult;
  } | null>(null);

  const handleCalculate = (input: CalculatorInput) => {
    const result = calculate(input);
    setCalculation({ input, result });
    trackCalculatorUsed(result.systemSizeKW, input.propertyType, input.area);
  };

  return (
    <>
      <SectionWrapper>
        <div className="mx-auto max-w-5xl">
          {/* Info banner */}
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
            <p className="text-sm text-text-light">
              Enter your monthly electricity consumption to get an instant estimate of system size,
              subsidies, and savings. No sign-up required.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Form */}
            <div>
              <SectionHeading title="Your Details" />
              <CalculatorForm onCalculate={handleCalculate} />
            </div>

            {/* Results */}
            <div>
              {calculation ? (
                <CalculatorResults
                  key={`${calculation.input.monthlyUnits}-${calculation.input.propertyType}-${calculation.input.area}`}
                  input={calculation.input}
                  result={calculation.result}
                />
              ) : (
                <div className="flex h-full items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 p-8">
                  <div className="text-center">
                    <Calculator className="mx-auto h-12 w-12 text-primary/20" />
                    <p className="mt-3 font-heading text-base font-semibold text-text-light">
                      Your results will appear here
                    </p>
                    <p className="mt-1 text-sm text-text-light">
                      Fill in the form and click &ldquo;Calculate Savings&rdquo;
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* How it works */}
      <SectionWrapper className="bg-bg-white">
        <SectionHeading
          title="How the Calculator Works"
          subtitle="Our estimates are based on Delhi-specific solar data and current subsidy policies."
        />
        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-bg p-5 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-bold text-text-inverse">
              1
            </div>
            <h3 className="mt-3 font-heading text-sm font-bold text-text">System Sizing</h3>
            <p className="mt-1 text-xs text-text-light">
              1 KW generates ~120 units/month in Delhi. We divide your consumption by 120 to recommend the right system size.
            </p>
          </div>
          <div className="rounded-xl bg-bg p-5 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-bold text-text-inverse">
              2
            </div>
            <h3 className="mt-3 font-heading text-sm font-bold text-text">Subsidy Calculation</h3>
            <p className="mt-1 text-xs text-text-light">
              Central subsidy (PM Surya Ghar) for residential + Delhi state subsidy &amp; GBI for Delhi connections (BSES, TPDDL, NDMC).
            </p>
          </div>
          <div className="rounded-xl bg-bg p-5 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-bold text-text-inverse">
              3
            </div>
            <h3 className="mt-3 font-heading text-sm font-bold text-text">Savings Estimate</h3>
            <p className="mt-1 text-xs text-text-light">
              Based on an average tariff of about ₹7/unit in Delhi and ₹6.5/unit in Haryana (DHBVN), and a 25-year panel lifespan.
            </p>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
