type GTagEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  [key: string]: string | number | undefined;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent({ action, ...params }: GTagEvent) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, params);
  }
}

// --- Contact events -------------------------------------------------------
// Never send names, phone numbers, emails, free-text locations or messages to analytics.

/** Where on the page a contact link sits, e.g. "header", "footer", "mobile_bar", "hero". */
export type LinkLocation = string;

export function trackCallClick(linkLocation: LinkLocation) {
  trackEvent({
    action: 'click_to_call',
    category: 'contact',
    page_path: window.location.pathname,
    link_location: linkLocation,
    branch: branchForPath(window.location.pathname),
  });
}

export function trackWhatsAppClick(linkLocation: LinkLocation) {
  trackEvent({
    action: 'whatsapp_click',
    category: 'contact',
    page_path: window.location.pathname,
    link_location: linkLocation,
    branch: branchForPath(window.location.pathname),
  });
}

/** Fire once after a successful form submission. Mark `generate_lead` as a key event in GA4. */
export function trackLead(form: 'contact' | 'calculator_email', propertyType?: string) {
  trackEvent({
    action: 'generate_lead',
    category: 'contact',
    form,
    property_type: propertyType,
    page_path: window.location.pathname,
    branch: branchForPath(window.location.pathname),
    first_campaign: getAttribution()?.campaign,
  });
}

/** Which office a page belongs to, for per-branch reporting. */
export function branchForPath(path: string): 'faridabad' | 'delhi' {
  return path.startsWith('/service-areas/faridabad') ? 'faridabad' : 'delhi';
}

// --- First-touch attribution ----------------------------------------------
// Stores the visitor's landing page and UTM campaign (e.g. gbp_faridabad) for this
// browser session, so a form lead can be tied back to the GBP listing or page that
// brought them. Contains no personal data.

const ATTRIBUTION_KEY = 'rx_attribution';

export interface Attribution {
  landingPage: string;
  source?: string;
  medium?: string;
  campaign?: string;
}

export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTRIBUTION_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const attribution: Attribution = {
      landingPage: window.location.pathname,
      source: params.get('utm_source') || undefined,
      medium: params.get('utm_medium') || undefined,
      campaign: params.get('utm_campaign') || undefined,
    };
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution));
  } catch {
    // sessionStorage unavailable (privacy mode) — attribution is best-effort.
  }
}

export function getAttribution(): Attribution | undefined {
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : undefined;
  } catch {
    return undefined;
  }
}

export function trackCalculatorUsed(
  systemSize: number,
  propertyType: string,
  area: string
) {
  trackEvent({
    action: 'calculator_used',
    category: 'engagement',
    system_size: systemSize,
    property_type: propertyType,
    area,
  });
}

export function trackCalculatorCTA(systemSize: number, channel: 'whatsapp' | 'email') {
  trackEvent({
    action: 'calculator_cta_click',
    category: 'engagement',
    system_size: systemSize,
    channel,
  });
}
