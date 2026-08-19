import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BeamsBackground } from '@/components/ui/BeamsBackground';
import { pageMetadata } from '@/lib/metadata';


export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'Woz Digital: who we are, what we believe, and why we founded a firm focused exclusively on executive-level AI strategy.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      {/* ── 1. Hero ──────────────────────────────────────────── */}
      <BeamsBackground className="bg-[#020d2e]">
        <div className="pt-36 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
              About
            </p>
            <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white mb-6 max-w-3xl leading-tight">
              The companies I work with don&rsquo;t need more AI. They need someone who tells them the truth about it.
            </h1>
            <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl leading-relaxed">
              Not better technology. Better thinking.
            </p>
          </div>
        </div>

      </BeamsBackground>

      {/* ── 2. The Founder ───────────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div className="reveal-on-scroll">
              <Image
                src="/matt-wozniak.jpg"
                alt="Matt Wozniak, Founder of Woz Digital"
                width={600}
                height={750}
                className="w-full rounded-lg object-cover"
                priority
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-3">
                The Founder
              </p>
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl text-[#001A57] mb-6 reveal-on-scroll">
                Matt Wozniak
              </h2>
              <div className="flex flex-col gap-5 font-[family-name:var(--font-montserrat)] text-[#333333] text-base leading-relaxed">
                <p className="reveal-on-scroll">
                  I&rsquo;ve spent 15+ years helping B2B organizations adopt technology and stay competitive. I&rsquo;ve sold enterprise solutions to Fortune 1000 companies, managed offshore development teams, and watched from the inside as organizations spent millions on tools they never fully used.
                </p>
                <p className="reveal-on-scroll" style={{ transitionDelay: '100ms' }}>
                  When AI hit, the same pattern was repeating. Companies racing to adopt, automating everything they could, and in the process erasing the very things that made them hard to compete with. The technology worked. The strategy didn&rsquo;t.
                </p>
                <p className="reveal-on-scroll" style={{ transitionDelay: '200ms' }}>
                  Woz Digital exists to fix that gap. Not by building AI systems, but by helping the leaders responsible for these decisions think clearly about what to adopt, what to protect, and how to bring their people along for the ride.
                </p>
                <p className="reveal-on-scroll" style={{ transitionDelay: '300ms' }}>
                  We&rsquo;re based in St. Louis, Missouri, and work with mid-market B2B companies from the St. Louis metro to clients nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Where Strategy Meets Behavioral Science ────────── */}
      <section className="bg-[#FAFBF3] pb-16 lg:pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white border border-[#001A57]/8 rounded-lg p-10 lg:p-14 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#566B68]" />
            <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-3">
              The Science Behind the Method
            </p>
            <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl lg:text-3xl text-[#001A57] mb-6 reveal-on-scroll">
              Where Strategy Meets Behavioral Science
            </h2>
            <div className="flex flex-col gap-5 font-[family-name:var(--font-montserrat)] text-[#333333] text-base leading-relaxed max-w-3xl">
              <p className="reveal-on-scroll">
                Most AI consultancies focus on the technology. We focus on the people who have to use it. Dr. Bridget Wozniak, a licensed psychologist, was instrumental in shaping the WOZ methodology. She saw what I was missing: AI adoption isn&rsquo;t about teaching people to use tools. It&rsquo;s about understanding how people respond to change.
              </p>
              <p className="reveal-on-scroll" style={{ transitionDelay: '100ms' }}>
                Her expertise in cognitive load, decision fatigue, and habit formation reshaped how we approach every engagement. Instead of just asking &ldquo;what can AI do?&rdquo;, we ask &ldquo;how will people actually adopt this?&rdquo; That shift is why our clients get results that stick. Workshop participants leave with clarity, not overwhelm. Pilots get adopted, not shelved. Teams build capability, not dependency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. What We Are Not ────────────────────────────────── */}
      <section className="bg-[#FAFBF3] pb-20 lg:pb-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl text-[#001A57] mb-8 reveal-on-scroll">
            What We Are Not
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                label: 'Not a technology vendor',
                body: 'We have no software to sell. Our only incentive is your clarity.',
                borderColor: '#566B68',
              },
              {
                label: 'Not a traditional consultancy',
                body: "We don't build dependency. Every engagement is designed to make your team stronger, not more reliant on us.",
                borderColor: '#4A6FA5',
              },
              {
                label: 'Not a training program',
                body: 'We teach skills, not slides. Every workshop is built around your real work, your real tools, and your real problems.',
                borderColor: '#001A57',
              },
            ].map((item, i) => (
              <div
                key={item.label}
                className="p-6 bg-white border border-[#001A57]/8 rounded-lg reveal-on-scroll"
                style={{
                  borderTopWidth: '4px',
                  borderTopColor: item.borderColor,
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                <p className="font-[family-name:var(--font-raleway)] font-semibold text-[#001A57] text-base mb-2">
                  {item.label}
                </p>
                <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Bottom CTA ────────────────────────────────────── */}
      <section className="py-10 lg:py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl md:text-3xl text-white mb-6 reveal-on-scroll">
            If this resonates, let&rsquo;s talk.
          </h2>
          <Link
            href="/lets-talk"
            className="btn-primary text-base px-8 py-4 hover-lift reveal-on-scroll"
            style={{ transitionDelay: '100ms' }}
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
