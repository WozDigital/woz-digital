import type { Metadata } from 'next';
import CommercialPage from '@/components/CommercialPage';
import { getCommercialPage } from '@/data/commercial-pages';
import { pageMetadata } from '@/lib/metadata';

const page = getCommercialPage('ai-consulting-midwest')!;

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: `/${page.slug}`,
});

export default function AiConsultingMidwestPage() {
  return <CommercialPage page={page} />;
}
