import type { Metadata } from 'next';
import CommercialPage from '@/components/CommercialPage';
import { getCommercialPage } from '@/data/commercial-pages';
import { pageMetadata } from '@/lib/metadata';

const page = getCommercialPage('ai-strategy-consultant-st-louis')!;

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: `/${page.slug}`,
});

export default function AiStrategyConsultantStLouisPage() {
  return <CommercialPage page={page} />;
}
