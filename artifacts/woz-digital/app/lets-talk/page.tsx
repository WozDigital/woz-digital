import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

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

      <div
        className="h-40"
        style={{ background: 'linear-gradient(to bottom, rgb(0,26,87) 0%, rgb(11,36,94) 12.5%, rgb(39,61,111) 25%, rgb(79,97,136) 37.5%, rgb(125,138,165) 50%, rgb(171,180,194) 62.5%, rgb(211,216,219) 75%, rgb(239,241,236) 87.5%, rgb(250,251,243) 100%)' }}
      />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
