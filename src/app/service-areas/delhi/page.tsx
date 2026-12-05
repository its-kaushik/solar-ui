import type { Metadata } from 'next';
import ServiceAreaPage from '@/components/ServiceAreaPage';
import { getServiceArea } from '@/data/service-areas';

const area = getServiceArea('delhi')!;

export const metadata: Metadata = {
  title: area.metaTitle,
  description: area.metaDescription,
  alternates: { canonical: '/service-areas/delhi' },
  openGraph: {
    title: `${area.metaTitle} — Raytrix Energy`,
    description: area.metaDescription,
    type: 'website',
    siteName: 'Raytrix Energy',
    locale: 'en_IN',
  },
};

export default function DelhiPage() {
  return <ServiceAreaPage area={area} />;
}
