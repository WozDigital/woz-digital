import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Woz Digital — AI Strategy & Executive Advisory',
  description:
    'Woz Digital helps senior executives cut through AI noise and take decisive action. Premium AI strategy consulting and executive advisory.',
};

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1800&q=80&auto=format&fit=crop';

const NAVY_TO_CREAM =
  'linear-gradient(to bottom, rgb(0,26,87) 0%, rgb(11,36,94) 12.5%, rgb(39,61,111) 25%, rgb(79,97,136) 37.5%, rgb(125,138,165) 50%, rgb(171,180,194) 62.5%, rgb(211,216,219) 75%, rgb(239,241,236) 87.5%, rgb(250,251,243) 100%)';

const CREAM_TO_NAVY =
  'linear-gradient(to bottom, rgb(250,251,243) 0%, rgb(239,241,236) 12.5%, rgb(211,216,219) 25%, rgb(171,180,194) 37.5%, rgb(125,138,165) 50%, rgb(79,97,136) 62.5%, rgb(39,61,111) 75%, rgb(11,36,94) 87.5%, rgb(0,26,87) 100%)';

const stats = [
  { value: '200+', label: 'Executive Engagements' },
  { value: '94%', label: 'Decision Confidence Rate' },
  { value: '18 mo', label: 'Avg. Implementation Horizon' },
];

const beliefs = [
  {
    title: 'AI is a leadership problem, not a technology problem.',
    body: "The organizations winning with AI aren't those with the best models. They're the ones whose leaders asked the right questions first.",
  },
  {
    title: 'Clarity before velocity.',
    body: 'Moving fast in the wrong direction is expensive. We help you build conviction before you commit capital and teams.',
  },
  {
    title: 'The window is real.',
    body: 'Competitive moats are being formed right now. The executives who act with conviction in the next 18 months will define their industries.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative w-full min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={HERO_IMAGE}
            alt="Misty forest at dawn — precision amid uncertainty"
            fill
            priority
            quality={85}
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(0,26,87,0.94) 0%, rgba(0,26,87,0.80) 45%, rgba(0,26,87,0.55) 75%, rgba(0,26,87,0.30) 100%)',
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0,26,87,0) 0%, rgba(0,26,87,0.55) 50%, rgba(0,26,87,0.90) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-32 lg:pt-36 lg:pb-48 w-full">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-6">
              AI Strategy · Executive Advisory
            </p>
            <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mb-8 leading-[1.07]">
              Cut through the noise.<br />
              <span className="text-[#4A6FA5]">Act with conviction.</span>
            </h1>
            <p className="font-[family-name:var(--font-montserrat)] text-base lg:text-lg text-white/75 leading-relaxed mb-10 max-w-xl">
              Woz Digital equips senior executives with the clarity they need to make
              decisive AI decisions — before the window for advantage closes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/lets-talk" className="btn-primary px-8 py-4 text-base">
                Request a Strategy Call
              </Link>
              <Link href="/point-of-view" className="btn-outline-white px-8 py-4 text-base">
                Read Our Point of View
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="h-40" style={{ background: NAVY_TO_CREAM }} />

      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
            <div className="lg:w-1/2">
              <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-4">
                What We Believe
              </p>
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl lg:text-4xl text-[#001A57] leading-tight reveal-on-scroll">
                Most AI initiatives fail at the executive level, not the technology level.
              </h2>
            </div>
            <div className="lg:w-1/2 flex flex-col gap-8">
              {beliefs.map((b, i) => (
                <div key={i} className="reveal-on-scroll">
                  <h3 className="font-[family-name:var(--font-raleway)] font-semibold text-lg text-[#001A57] mb-2">
                    {b.title}
                  </h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-[#333333] leading-relaxed text-sm">
                    {b.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="h-40" style={{ background: CREAM_TO_NAVY }} />

      <section className="bg-[#001A57] py-16 lg:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
            {stats.map((s, i) => (
              <div key={i} className="text-center reveal-on-scroll">
                <div className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white mb-2">
                  {s.value}
                </div>
                <div className="font-[family-name:var(--font-montserrat)] text-sm text-white/60 tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-40" style={{ background: NAVY_TO_CREAM }} />

      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-4">
            How We Work
          </p>
          <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl lg:text-4xl text-[#001A57] mb-14 reveal-on-scroll">
            Executive Advisory, Built Around You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Strategic Orientation',
                body: "A structured deep-dive into your organization's AI readiness, competitive position, and decision-making bottlenecks.",
              },
              {
                step: '02',
                title: 'Conviction Framework',
                body: 'A proprietary analysis that transforms vendor noise into a clear, prioritized action agenda you can actually defend in the boardroom.',
              },
              {
                step: '03',
                title: 'Ongoing Partnership',
                body: 'Retained advisory access for quarterly strategy reviews, decision-point coaching, and board-level narrative support.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#001A57]/8 rounded-lg p-8 text-left hover-lift reveal-on-scroll"
              >
                <div className="font-[family-name:var(--font-raleway)] font-bold text-4xl text-[#001A57]/12 mb-4">
                  {item.step}
                </div>
                <h3 className="font-[family-name:var(--font-raleway)] font-semibold text-lg text-[#001A57] mb-3">
                  {item.title}
                </h3>
                <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <Link href="/advisory" className="btn-primary px-8 py-4 text-base">
              Explore the Advisory
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
