/** Pre-filled WhatsApp messages. City pages ask for the sector/locality so we can qualify faster. */
const CITY_MESSAGES: Record<string, string> = {
  faridabad: "Hi, I'm considering rooftop solar for my home in Faridabad. My sector is: ",
  gurgaon: "Hi, I'm considering rooftop solar for my home in Gurgaon. My sector/locality is: ",
  delhi: "Hi, I'm considering rooftop solar for my home in Delhi. My locality is: ",
  'chhatarpur-farmhouses': "Hi, I'm considering solar for my farmhouse. It is in: ",
  'south-delhi': "Hi, I'm considering rooftop solar for my home in South Delhi. My colony is: ",
  'west-delhi': "Hi, I'm considering rooftop solar for my home in West Delhi. My locality is: ",
};

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi, I'm interested in rooftop solar installation. Please share more details.";

export function whatsappMessageForCity(citySlug?: string): string {
  return (citySlug && CITY_MESSAGES[citySlug]) || DEFAULT_WHATSAPP_MESSAGE;
}

/** City slug for a pathname like /service-areas/faridabad. */
export function citySlugFromPath(pathname: string): string | undefined {
  const match = pathname.match(/^\/service-areas\/([a-z-]+)/);
  return match?.[1];
}

export function whatsappHref(message: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
