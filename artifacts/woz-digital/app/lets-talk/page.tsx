import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { GradientNavyToCream } from '@/components/Dividers';
import FooterCTABand from '@/components/FooterCTABand';

export const metadata: Metadata = {
  title: "Let's Talk",
  description:
    'Request a strategy call with Woz Digital. A real conversation — not a sales pitch.',
};

export default function LetsTalkPage() {
  return (
    <>
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            Get in Touch
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white mb-6 max-w-2xl leading-tight">
            Let&rsquo;s Talk
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl leading-relaxed">
            This is a real conversation, not a sales pitch.
          </p>
        </div>
      </section>

      <GradientNavyToCream />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </section>

      <FooterCTABand />
    </>
  );
}
