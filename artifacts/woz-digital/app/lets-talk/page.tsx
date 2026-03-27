import type { Metadata } from 'next';
import LetsTalkContent from '@/components/LetsTalkContent';

export const metadata: Metadata = {
  title: "Let's Talk | Request a Strategy Call \u2014 Woz Digital",
  description:
    'Ready to explore what AI can do for your business? Start a real conversation with Woz Digital. No sales pitch, just clarity.',
};

export default function LetsTalkPage() {
  return <LetsTalkContent />;
}
