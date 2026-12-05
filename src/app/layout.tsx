import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';
import MobileCTABar from '@/components/MobileCTABar';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import ContactTracking from '@/components/ContactTracking';
import { siteGraph } from '@/lib/schema';
import './globals.css';

// Fonts are self-hosted (Latin subset, variable weight) so the build never depends on
// Google Fonts: its newer `/l/font?kit=…&skey=…` URLs break next/font/google under Turbopack.
// Both fonts are SIL Open Font License.
const inter = localFont({
  src: './fonts/inter-latin.woff2',
  variable: '--font-inter',
  weight: '400 600',
  display: 'swap',
});

const plusJakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  variable: '--font-plus-jakarta-sans',
  weight: '600 800',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.raytrixenergy.com'),
  title: {
    default: 'Raytrix Energy — Rooftop Solar Installation in Delhi',
    template: '%s — Raytrix Energy',
  },
  description:
    'PM Surya Ghar empanelled rooftop solar installer for Delhi & Haryana. Up to ₹1,56,000 subsidy in Delhi. Net metering with BSES, TPDDL & DHBVN. 5-year AMC included.',
  openGraph: {
    title: 'Raytrix Energy — Rooftop Solar Installation in Delhi',
    description:
      'Get rooftop solar panels installed in Delhi with up to ₹1,56,000 government subsidy.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Raytrix Energy',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@raytrixenergy',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph()) }}
        />
        <GoogleAnalytics />
        <ContactTracking />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
        <MobileCTABar />
      </body>
    </html>
  );
}
