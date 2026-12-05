'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { citySlugFromPath, whatsappHref, whatsappMessageForCity } from '@/lib/whatsapp';

export default function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const href = whatsappHref(whatsappMessageForCity(citySlugFromPath(pathname)));

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-track-location="floating_button"
      className="fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-110 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14 lg:bottom-8 lg:right-8"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
      {/* Pulse ring */}
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
    </a>
  );
}
