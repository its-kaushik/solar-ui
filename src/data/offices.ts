export interface Office {
  /** Short label shown above the address, e.g. "Delhi Office (Sangam Vihar)". */
  label: string;
  city: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  /** One-line address for display. Must match the Google Business Profile exactly. */
  fullAddress: string;
  /** Short link that opens the office's Google Business Profile in Google Maps. */
  mapsUrl: string;
  /** Stable Google Maps CID link for the Business Profile — used as `hasMap` in schema. */
  gbpUrl: string;
  /** Map pin from the Google Business Profile. */
  geo: { latitude: number; longitude: number };
  /** Google Maps embed query. */
  mapQuery: string;
}

/** Opening hours for both offices: 9 AM – 10 PM, all 7 days. */
export const openingHours = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '09:00',
  closes: '22:00',
  label: '9 AM – 10 PM, all 7 days',
};

/**
 * Delhi visitor address — written exactly as on the Delhi Google Business Profile.
 * Use this everywhere a customer-facing address is shown (contact, footer, schema).
 */
export const delhiOffice: Office = {
  label: 'Delhi Office (Sangam Vihar)',
  city: 'Delhi',
  streetAddress: 'A-85, Block B, Devli, Sangam Vihar',
  addressLocality: 'New Delhi',
  addressRegion: 'Delhi',
  postalCode: '110080',
  fullAddress: 'A-85, Block B, Devli, Sangam Vihar, New Delhi – 110080',
  mapsUrl: 'https://maps.app.goo.gl/Nbu4abNBQ3mddBH78',
  gbpUrl: 'https://maps.google.com/?cid=11913042485931898874',
  geo: { latitude: 28.5056478, longitude: 77.2420308 },
  mapQuery: 'Raytrix Energy (OPC) Private Limited, Sangam Vihar, New Delhi 110080',
};

export const faridabadOffice: Office = {
  label: 'Faridabad Office',
  city: 'Faridabad',
  streetAddress: 'A-140, Ground Floor, Ashoka Enclave Part II, Sector 37',
  addressLocality: 'Faridabad',
  addressRegion: 'Haryana',
  postalCode: '121003',
  fullAddress: 'A-140, Ground Floor, Ashoka Enclave Part II, Sector 37, Faridabad, Haryana – 121003',
  mapsUrl: 'https://maps.app.goo.gl/PKHJf44HyRTY6gNL7',
  gbpUrl: 'https://maps.google.com/?cid=5038650744609718044',
  geo: { latitude: 28.4758237, longitude: 77.3139174 },
  mapQuery: 'Raytrix Energy (OPC) Private Limited, Sector 37, Faridabad 121003',
};

/** Customer-facing offices, in display order. */
export const offices: Office[] = [delhiOffice, faridabadOffice];

/**
 * Registered office as filed with the Registrar of Companies (CIN U35105DL2026OPC465236).
 * Same premises as the Delhi office; only shown where it is labelled "Registered office".
 */
export const registeredOffice = {
  fullAddress: 'A-85/A, Sangam Vihar, Deoli, New Delhi – 110062',
};

export function postalAddress(office: Office) {
  return {
    '@type': 'PostalAddress',
    streetAddress: office.streetAddress,
    addressLocality: office.addressLocality,
    addressRegion: office.addressRegion,
    postalCode: office.postalCode,
    addressCountry: 'IN',
  };
}

export function geoCoordinates(office: Office) {
  return {
    '@type': 'GeoCoordinates',
    latitude: office.geo.latitude,
    longitude: office.geo.longitude,
  };
}

export const openingHoursSchema = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: openingHours.days,
  opens: openingHours.opens,
  closes: openingHours.closes,
};

/** Every DISCOM we handle net metering and subsidy paperwork with. Always name them individually. */
export const discoms = {
  delhi: ['BSES Rajdhani', 'BSES Yamuna', 'Tata Power-DDL (TPDDL)', 'NDMC'],
  haryana: ['DHBVN', 'UHBVN'],
};
export const allDiscomsLabel = 'BSES Rajdhani, BSES Yamuna, Tata Power-DDL (TPDDL), NDMC, DHBVN and UHBVN';
