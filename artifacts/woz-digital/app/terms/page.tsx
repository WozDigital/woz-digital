import type { Metadata } from 'next';
import { GradientNavyToCream } from '@/components/Dividers';
import Link from 'next/link';
import FooterCTABand from '@/components/FooterCTABand';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Woz Digital terms of service.',
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            Legal
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white leading-tight">
            Terms of Service
          </h1>
        </div>
      </section>
      <GradientNavyToCream />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed mb-8">
            These terms of service are currently being drafted. Please check back soon or{' '}
            <Link href="/lets-talk" className="text-[#4A6FA5] hover:text-[#001A57] transition-colors">
              contact us
            </Link>{' '}
            if you have questions.
          </p>
        </div>
      </section>

      <FooterCTABand />
    </>
  );
}
