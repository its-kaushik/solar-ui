'use client';

import { useEffect } from 'react';
import { captureAttribution, trackCallClick, trackWhatsAppClick } from '@/lib/analytics';

/**
 * Sitewide, render-nothing component:
 * - records first-touch attribution (landing page + UTM campaign) for the session;
 * - fires `click_to_call` / `whatsapp_click` for EVERY tel: and wa.me link on the site,
 *   including links rendered by server components, via one delegated click listener.
 * A link can name its position with data-track-location="…"; otherwise header/footer/main is used.
 */
export default function ContactTracking() {
  useEffect(() => {
    captureAttribution();

    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const isCall = href.startsWith('tel:');
      const isWhatsApp = href.includes('wa.me/') || href.includes('api.whatsapp.com');
      if (!isCall && !isWhatsApp) return;

      const location =
        link.closest('[data-track-location]')?.getAttribute('data-track-location') ||
        (link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : 'main');

      if (isCall) trackCallClick(location);
      else trackWhatsAppClick(location);
    }

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
