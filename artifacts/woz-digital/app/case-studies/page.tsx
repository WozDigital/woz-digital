import type { Metadata } from 'next';
import CaseStudiesContent from '@/components/CaseStudiesContent';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Case Studies | Real AI Strategy Results',
  description:
    'See how Woz Digital helps executives implement AI strategy with real outcomes, from healthcare automation to sales enablement.',
  path: '/case-studies',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Case Studies | Real AI Strategy Results',
  description:
    'See how Woz Digital helps executives implement AI strategy with real outcomes \u2014 from healthcare automation to sales enablement.',
  url: 'https://wozdigital.com/case-studies',
  publisher: {
    '@type': 'Organization',
    name: 'Woz Digital',
    url: 'https://wozdigital.com',
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudiesContent />
    </>
  );
}
