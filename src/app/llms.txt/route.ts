import { delhiOffice, faridabadOffice, openingHours, allDiscomsLabel } from '@/data/offices';
import { getAllPosts } from '@/lib/blog';
import { formatCurrency } from '@/lib/format';
import {
  PRICE_DATE_LABEL,
  faridabadHybrid5kW,
  faridabadHybridSubsidy,
  priceAfterSubsidy,
  pricePackages,
} from '@/data/pricing';
import { CALLBACK_PROMISE, ENTITY_STATEMENT, LEGAL_NAME, SITE_URL, founder } from '@/lib/site';

export const dynamic = 'force-static';

// llms.txt (https://llmstxt.org): a plain-markdown summary for AI assistants.
// Built from the same data as the site so every fact stays consistent with the pages.
export function GET() {
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER;
  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`)
    .join('\n');

  const prices = pricePackages
    .map(
      (p) =>
        `- ${p.name}${p.battery ? ` (${p.battery})` : ''}: Delhi ${formatCurrency(p.prices.delhi)} (about ${formatCurrency(
          priceAfterSubsidy(p, 'delhi')
        )} after subsidy) · Haryana ${formatCurrency(p.prices.haryana)} (about ${formatCurrency(
          priceAfterSubsidy(p, 'haryana')
        )} after subsidy)`
    )
    .join('\n') +
    `\n- ${faridabadHybrid5kW.name} (${faridabadHybrid5kW.battery}), Faridabad only: ${formatCurrency(
      faridabadHybrid5kW.price
    )} (about ${formatCurrency(faridabadHybrid5kW.price - faridabadHybridSubsidy)} after subsidy)`;

  const body = `# Raytrix Energy

> ${ENTITY_STATEMENT}

## Key facts

- Legal name: ${LEGAL_NAME} (CIN U35105DL2026OPC465236, GSTIN 07AAPCR7379M1ZB)
- Founder & Director: ${founder.name} — ${founder.educationShort}. ${founder.oversight}
- Delhi office: ${delhiOffice.fullAddress} (Google Maps: ${delhiOffice.mapsUrl})
- Faridabad office: ${faridabadOffice.fullAddress} (Google Maps: ${faridabadOffice.mapsUrl})
- Hours: ${openingHours.label}, both offices${phone ? `\n- Phone / WhatsApp: +91 ${phone}` : ''}
- Email: raytrixenergy@gmail.com
- Callback: ${CALLBACK_PROMISE}
- Empanelment: PM Surya Ghar Muft Bijli Yojana vendor for Delhi and Haryana
- Net metering handled with: ${allDiscomsLabel}
- Service area: all of Delhi and Haryana, including South Delhi, Najafgarh, Gurugram (Gurgaon), Faridabad and Palwal
- Subsidy (residential, 3 kW or larger): up to ₹78,000 central PM Surya Ghar subsidy everywhere; in Delhi up to ₹78,000 more from the Delhi state subsidy (up to ₹1,56,000 combined). Credited about 45 days after commissioning and net metering.
- Equipment: Adani or Waaree TOPCon bifacial panels (30-year warranty); inverters with a 10-year warranty; hybrid batteries with a 5 or 10-year warranty
- Included with every installation: structure, Polycab wiring, AC and DC earthing, lightning arrester, net metering, subsidy paperwork, 5 years of free maintenance (3 visits a year)

## Prices (${PRICE_DATE_LABEL}, GST included, starting prices — exact quote after a free site survey)

${prices}

The customer pays the full price at installation; the subsidy is credited about 45 days after commissioning. Solar pergolas are quoted after a site survey. Full details: ${SITE_URL}/pricing

## Main pages

- [Home](${SITE_URL}/): rooftop solar installation in Delhi & Haryana
- [About & founder](${SITE_URL}/about): company story, founder, credentials
- [Pricing](${SITE_URL}/pricing): 3 kW, 5 kW and 10 kW prices for Delhi and Haryana, before and after subsidy
- [Residential solar](${SITE_URL}/services/residential): on-grid, hybrid and off-grid systems for homes
- [Commercial solar](${SITE_URL}/services/commercial)
- [Maintenance & AMC](${SITE_URL}/services/maintenance)
- [Solar pergola](${SITE_URL}/services/solar-pergola): raised solar structures 8.5–10 ft high that keep the terrace usable; 10 kW pergola in DLF Phase 1; structure quoted after survey
- [Our work](${SITE_URL}/our-work): real installations and verified Google reviews
- [Solar in Delhi](${SITE_URL}/service-areas/delhi): all four Delhi DISCOMs, up to ₹1,56,000 subsidy, Sangam Vihar and Jharoda Kalan projects
- [Solar in South Delhi](${SITE_URL}/service-areas/south-delhi): GK, Saket, Vasant Vihar, Defence Colony; larger homes, raised frames, Sangam Vihar project
- [Solar in West Delhi & Najafgarh](${SITE_URL}/service-areas/west-delhi): multi-floor homes with one connection per floor, each with its own subsidy; Jharoda Kalan 15 kW project
- [Farmhouse solar in Chhatarpur](${SITE_URL}/service-areas/chhatarpur-farmhouses): large and hybrid systems for Chhatarpur, Sainik Farms, Sultanpur and Westend Greens farmhouses; subsidy on domestic connections
- [Solar in Faridabad](${SITE_URL}/service-areas/faridabad): DHBVN net metering, local office in Sector 37
- [Solar in Gurgaon](${SITE_URL}/service-areas/gurgaon): DHBVN net metering, DLF Phase 1 pergola project
- [Subsidy guide](${SITE_URL}/subsidy-guide), [PM Surya Ghar](${SITE_URL}/subsidy-guide/pm-surya-ghar), [Delhi Solar Policy 2026](${SITE_URL}/subsidy-guide/delhi-state-subsidy) (state subsidy ₹26,000/kW up to ₹78,000; free solar up to 3 kW for homes using up to 400 units; GBI ended for new homes; sourced from the 17 Sept 2026 gazette), [How to apply](${SITE_URL}/subsidy-guide/how-to-apply)
- [DCR solar panels & ALMM List-II](${SITE_URL}/subsidy-guide/dcr-solar-panels): PM Surya Ghar subsidy needs DCR panels (Indian modules with Indian cells); MNRE's ALMM List-II exemption for net-metering projects ends 31 Dec 2026 (O.M. 283/53/2026-GRID SOLAR); from January 2027 every system we install for net metering uses DCR / List-II panels
- [Solar savings calculator](${SITE_URL}/solar-calculator)
- [Contact](${SITE_URL}/contact)

## Guides

${posts}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
