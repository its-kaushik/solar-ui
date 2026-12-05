// Single source of truth for who Raytrix Energy is. Used by the sitewide schema graph,
// the About page, blog bylines and llms.txt — keep these facts identical everywhere
// (see docs/SEO-PLAN.md §2).

export const SITE_URL = 'https://www.raytrixenergy.com';

/** Stable JSON-LD node ids. Page-level schema references these instead of repeating the entity. */
export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  founder: `${SITE_URL}/about#founder`,
  delhiOffice: `${SITE_URL}/#delhi-office`,
  faridabadOffice: `${SITE_URL}/#faridabad-office`,
};

export const LEGAL_NAME = 'Raytrix Energy (OPC) Private Limited';
export const BRAND_NAME = 'Raytrix Energy';

/** The one-line entity statement. Reuse word for word (About, GBP, directories, llms.txt). */
export const ENTITY_STATEMENT =
  'Raytrix Energy (OPC) Private Limited is a rooftop solar EPC company founded by Mayank Kaushik, based in Sangam Vihar, South Delhi, with a branch office in Sector 37, Faridabad. It is an empanelled PM Surya Ghar Muft Bijli Yojana vendor for Delhi and Haryana, installing on-grid, hybrid and pergola solar systems for homes, farmhouses and businesses, with full subsidy and net-metering paperwork and 5 years of free maintenance.';

export const founder = {
  name: 'Mayank Kaushik',
  role: 'Founder & Director',
  education: 'B.Tech in Computer Science, Manav Rachna International Institute of Research and Studies (MRIIRS), Faridabad',
  educationShort: 'B.Tech (Computer Science), MRIIRS Faridabad',
  institution: 'Manav Rachna International Institute of Research and Studies',
  photo: '/images/founder/mayank-kaushik.webp',
  photoAlt: 'Mayank Kaushik, founder of Raytrix Energy',
  /** Confirmed true by the founder — keep it prominent. */
  oversight: 'Mayank personally oversees every installation.',
  /** The founder's own words. Do not rewrite without his approval. */
  story: [
    'I started Raytrix Energy because I wanted to put my education to practical use and help families make an informed decision about rooftop solar. It’s a big investment, and I believe a homeowner deserves to understand what they’re paying for, how much they can realistically expect to save, and who they can call if they need help later.',
    'For me, that starts with sitting down with the family, looking at their electricity bills, and walking the roof with them. If a water tank casts shade where we’re planning to put the panels, I want to show them what that means. If a smaller system makes better financial sense for them, I want to explain the numbers and recommend it.',
    'That’s the kind of company I wanted to build: one where customers understand the advice they’re getting and know they can still call me after the installation.',
  ],
};

export const socialProfiles = [
  'https://www.instagram.com/raytrixenergy',
  'https://www.facebook.com/raytrixenergy/',
  'https://x.com/raytrixenergy',
];

export const CALLBACK_PROMISE = 'We call back within 30 minutes (9 AM–10 PM, all 7 days).';
