import type { Metadata } from 'next';
import LetsTalkContent from '@/components/LetsTalkContent';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: "Let's Talk | Request a Strategy Call",
  description:
    'Ready to explore what AI can do for your business? Start a real conversation with Woz Digital. No sales pitch, just clarity.',
  path: '/lets-talk',
});

export default function LetsTalkPage() {
  return <LetsTalkContent />;
}
