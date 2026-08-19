import Link from 'next/link';
import FloatingPaths from '@/components/ui/FloatingPaths';
import JsonLd from '@/components/JsonLd';
import { faqJsonLd } from '@/data/site';
import type { CommercialPage as CommercialPageData } from '@/data/commercial-pages';

const relatedLinks = [
  { href: '/how-we-help', label: 'How We Help' },
  { href: '/lets-talk', label: "Let's Talk" },
  { href: '/about', label: 'About' },
  { href: '/case-studies', label: 'Case Studies' },
];

export default function CommercialPage({ page }: { page: CommercialPageData }) {
  return (
    <>
      <JsonLd data={faqJsonLd(page.faqs)} />

      <section className="relative w-full overflow-hidden bg-[#020d2e] pt-36 pb-24 px-6">
        <div className="absolute inset-0">
          <FloatingPaths position={1} />
          <FloatingPaths position={-1} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            {page.eyebrow}
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-6xl text-white mb-8 max-w-3xl leading-tight">
            {page.h1}
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl leading-relaxed">
            {page.dek}
          </p>
        </div>
      </section>

      {page.sections.map((section) => (
        <section key={section.heading} className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl lg:text-4xl text-[#001A57] mb-8 reveal-on-scroll">
              {section.heading}
            </h2>
            <div className="flex flex-col gap-5 font-[family-name:var(--font-montserrat)] text-[#333333] text-base leading-relaxed">
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="reveal-on-scroll">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[#FAFBF3] pb-20 lg:pb-28 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-3">
            FAQ
          </p>
          <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl text-[#001A57] mb-10 reveal-on-scroll">
            Questions We Hear Most
          </h2>
          <div className="flex flex-col gap-8">
            {page.faqs.map((faq) => (
              <div key={faq.question} className="reveal-on-scroll">
                <h3 className="font-[family-name:var(--font-raleway)] font-semibold text-xl text-[#001A57] mb-3">
                  {faq.question}
                </h3>
                <p className="font-[family-name:var(--font-montserrat)] text-[#333333] text-base leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFBF3] pb-20 lg:pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-5">
            Keep reading
          </p>
          <nav className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-[#4A6FA5] hover:text-[#001A57] transition-colors"
              >
                {link.label} <span aria-hidden="true">&#8594;</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-10 lg:py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl md:text-4xl text-white mb-4 leading-tight">
            Every engagement begins with a no-obligation strategy call.
          </h2>
          <p className="font-[family-name:var(--font-montserrat)] text-white/60 text-base mb-8 max-w-xl mx-auto">
            This is a real conversation, not a sales pitch.
          </p>
          <Link href="/lets-talk" className="btn-primary text-base px-8 py-4 hover-lift">
            Request a Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
