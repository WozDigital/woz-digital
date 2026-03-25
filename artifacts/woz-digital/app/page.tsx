import type { Metadata } from 'next';
import Link from 'next/link';
import { WaveNavyToCream, DiagonalCreamToNavy } from '@/components/Dividers';
import HomeHero from '@/components/HomeHero';

export const metadata: Metadata = {
  title: 'Woz Digital | AI Strategy & Executive Advisory',
  description:
    'Woz Digital helps senior executives cut through AI noise and take decisive action. Premium AI strategy consulting and executive advisory.',
};

function NetworkNodeBg({ opacity = 0.08 }: { opacity?: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle cx="10%" cy="20%" r="3" fill="white" fillOpacity={opacity} />
      <circle cx="25%" cy="60%" r="4" fill="white" fillOpacity={opacity * 0.9} />
      <circle cx="40%" cy="15%" r="2.5" fill="white" fillOpacity={opacity * 0.7} />
      <circle cx="55%" cy="75%" r="3.5" fill="white" fillOpacity={opacity} />
      <circle cx="70%" cy="35%" r="3" fill="white" fillOpacity={opacity * 0.8} />
      <circle cx="85%" cy="55%" r="4" fill="white" fillOpacity={opacity * 0.9} />
      <circle cx="90%" cy="85%" r="2.5" fill="white" fillOpacity={opacity * 0.7} />
      <circle cx="15%" cy="80%" r="3" fill="white" fillOpacity={opacity * 0.8} />
      <circle cx="60%" cy="45%" r="2" fill="white" fillOpacity={opacity * 0.6} />
      <line x1="10%" y1="20%" x2="25%" y2="60%" stroke="white" strokeWidth="0.6" strokeOpacity={opacity * 0.7} />
      <line x1="25%" y1="60%" x2="40%" y2="15%" stroke="white" strokeWidth="0.6" strokeOpacity={opacity * 0.6} />
      <line x1="40%" y1="15%" x2="70%" y2="35%" stroke="white" strokeWidth="0.6" strokeOpacity={opacity * 0.7} />
      <line x1="70%" y1="35%" x2="85%" y2="55%" stroke="white" strokeWidth="0.6" strokeOpacity={opacity * 0.6} />
      <line x1="55%" y1="75%" x2="85%" y2="55%" stroke="white" strokeWidth="0.6" strokeOpacity={opacity * 0.7} />
      <line x1="15%" y1="80%" x2="55%" y2="75%" stroke="white" strokeWidth="0.6" strokeOpacity={opacity * 0.6} />
      <line x1="60%" y1="45%" x2="90%" y2="85%" stroke="white" strokeWidth="0.6" strokeOpacity={opacity * 0.5} />
    </svg>
  );
}

const beliefs = [
  {
    title: "Your competitive advantage isn\u2019t automatable.",
    body: 'If you can hand your edge to a machine, so can your competitor. The real win is making your organization irreplaceable.',
  },
  {
    title: 'Leadership is the bottleneck, not technology.',
    body: "The organizations winning with AI aren\u2019t the ones with the best tools. They\u2019re the ones whose leaders asked the right questions first.",
  },
  {
    title: 'Prove it before you scale it.',
    body: 'Start small. Measure what actually happened. Scale what works.',
  },
];

const wozPhases = [
  {
    letter: 'W',
    phase: 'Warm-Up',
    color: '#4A6FA5',
    glowColor: 'rgba(74, 111, 165, 0.4)',
    label: 'Individual Adoption',
    body: 'Build confidence from the ground up. One person, one real win.',
  },
  {
    letter: 'O',
    phase: 'Operate',
    color: '#566B68',
    glowColor: 'rgba(86, 107, 104, 0.4)',
    label: 'Team & Department Scaling',
    body: 'Where individual adoption meets organizational architecture. This is where most companies stall.',
  },
  {
    letter: 'Z',
    phase: 'Zoom',
    color: '#001A57',
    glowColor: 'rgba(0, 26, 87, 0.4)',
    label: 'Organization-Wide Transformation',
    body: "AI isn\u2019t a project anymore. It\u2019s how your organization thinks and operates.",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <WaveNavyToCream />

      {/* ── 2. The Problem ───────────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="mx-auto text-center" style={{ maxWidth: '720px' }}>
          <div className="font-[family-name:var(--font-montserrat)] font-medium text-[#001A57] space-y-2" style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.4rem)', lineHeight: 1.75, letterSpacing: '0.01em' }}>
            <p className="reveal-on-scroll">
              The problem isn&rsquo;t awareness.
            </p>
            <p className="reveal-on-scroll" style={{ transitionDelay: '150ms' }}>
              Every executive knows AI matters.
            </p>
            <p className="reveal-on-scroll" style={{ transitionDelay: '300ms' }}>
              The problem is that no one is showing you what it actually looks like to get it right.
            </p>
            <p className="reveal-on-scroll" style={{ transitionDelay: '450ms' }}>
              Not in theory. In your business, with your team, on your timeline.
            </p>
          </div>
          <div
            className="mx-auto mt-10 h-[2px] bg-[#4A6FA5] reveal-on-scroll line-expand"
            style={{ width: '30%', transitionDelay: '600ms' }}
          />
        </div>
      </section>

      {/* ── 3. What We Believe Preview ────────────────────────── */}
      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-0 items-start">
            <div className="lg:w-1/2 lg:pr-16">
              <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-4">
                What We Believe
              </p>
              <h2
                className="font-[family-name:var(--font-raleway)] font-bold text-3xl lg:text-4xl text-[#001A57] leading-tight reveal-on-scroll"
                style={{ textShadow: '0 1px 2px rgba(0,26,87,0.1)' }}
              >
                Most AI initiatives fail at the executive level, not the technology level.
              </h2>
            </div>

            <div className="hidden lg:block w-px bg-[#566B68]/25 self-stretch shrink-0" />

            <div className="lg:w-1/2 lg:pl-16 flex flex-col gap-8">
              {beliefs.map((b, i) => (
                <div
                  key={i}
                  className="reveal-on-scroll slide-right group"
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <h3 className="font-[family-name:var(--font-raleway)] font-semibold text-lg text-[#001A57] mb-2 transition-colors duration-300 group-hover:text-[#4A6FA5]">
                    {b.title}
                  </h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-[#333333] leading-relaxed text-sm">
                    {b.body}
                  </p>
                </div>
              ))}
              <Link
                href="/point-of-view"
                className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-[#4A6FA5] hover:text-[#001A57] transition-colors group/link reveal-on-scroll slide-right"
                style={{ transitionDelay: '500ms' }}
              >
                Read more{' '}
                <span className="inline-block transition-transform duration-200 group-hover/link:translate-x-1">
                  &#8594;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Subtle separator ─────────────────────────────────── */}
      <div className="bg-[#FAFBF3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-[#001A57]/8" />
        </div>
      </div>

      {/* ── 4. WOZ Approach Preview ──────────────────────────── */}
      <section
        className="py-20 lg:py-28 px-6 relative overflow-hidden"
        style={{ background: '#F5F6EE' }}
      >
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="20%" cy="30%" r="3" fill="#001A57" fillOpacity="0.04" />
          <circle cx="50%" cy="70%" r="4" fill="#001A57" fillOpacity="0.03" />
          <circle cx="75%" cy="25%" r="2.5" fill="#001A57" fillOpacity="0.04" />
          <circle cx="35%" cy="80%" r="3" fill="#001A57" fillOpacity="0.03" />
          <circle cx="85%" cy="60%" r="3.5" fill="#001A57" fillOpacity="0.04" />
          <line x1="20%" y1="30%" x2="50%" y2="70%" stroke="#001A57" strokeWidth="0.5" strokeOpacity="0.03" />
          <line x1="50%" y1="70%" x2="75%" y2="25%" stroke="#001A57" strokeWidth="0.5" strokeOpacity="0.03" />
          <line x1="75%" y1="25%" x2="85%" y2="60%" stroke="#001A57" strokeWidth="0.5" strokeOpacity="0.03" />
          <line x1="35%" y1="80%" x2="85%" y2="60%" stroke="#001A57" strokeWidth="0.5" strokeOpacity="0.03" />
        </svg>

        <div className="max-w-7xl mx-auto relative">
          <div className="mb-14 text-center">
            <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-3 reveal-on-scroll">
              Our Methodology
            </p>
            <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl lg:text-4xl text-[#001A57] reveal-on-scroll" style={{ transitionDelay: '100ms' }}>
              The WOZ Approach
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Connecting line (md+) with draw animation */}
            <svg
              className="hidden md:block absolute left-[calc(16.66%+1.5rem)] h-[2px] overflow-visible reveal-on-scroll woz-line-draw"
              viewBox="0 0 1000 2"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ width: 'calc(66.66% - 3rem)', top: 'calc(7.5rem / 2)' }}
            >
              <defs>
                <linearGradient id="homeWozGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4A6FA5" />
                  <stop offset="50%" stopColor="#566B68" />
                  <stop offset="100%" stopColor="#001A57" />
                </linearGradient>
              </defs>
              <line
                x1="0" y1="1" x2="1000" y2="1"
                stroke="url(#homeWozGrad)"
                strokeWidth="2"
                className="woz-draw-path"
              />
            </svg>

            {wozPhases.map((phase, i) => {
              const isOperate = phase.letter === 'O';
              const circleSize = isOperate ? 'w-[7rem] h-[7rem]' : 'w-24 h-24';
              const textSize = isOperate ? 'text-5xl' : 'text-4xl';

              return (
                <div
                  key={phase.letter}
                  className="relative flex flex-col items-center text-center px-6 pb-10 md:pb-0"
                >
                  <div className="h-[7.5rem] flex items-center justify-center mb-6">
                    <div
                      className={`relative z-10 ${circleSize} rounded-full flex items-center justify-center shadow-sm reveal-on-scroll scale-in transition-transform duration-300 hover:scale-105`}
                      style={{
                        background: phase.color,
                        transitionDelay: `${i * 300 + 200}ms`,
                        '--glow-color': phase.glowColor,
                      } as React.CSSProperties}
                    >
                      <span className={`font-[family-name:var(--font-raleway)] font-bold ${textSize} text-white`}>
                        {phase.letter}
                      </span>
                    </div>
                  </div>

                  {i < wozPhases.length - 1 && (
                    <div className="md:hidden text-[#001A57]/25 text-2xl mb-6" aria-hidden="true">&#8595;</div>
                  )}

                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium font-[family-name:var(--font-montserrat)] tracking-wide mb-3 reveal-on-scroll"
                    style={{
                      background: `${phase.color}18`,
                      color: phase.color,
                      transitionDelay: `${i * 300 + 400}ms`,
                    }}
                  >
                    {phase.label}
                  </span>

                  <h3
                    className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] mb-3 reveal-on-scroll"
                    style={{ transitionDelay: `${i * 300 + 400}ms` }}
                  >
                    {phase.phase}
                  </h3>
                  <p
                    className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed max-w-xs mx-auto reveal-on-scroll"
                    style={{ transitionDelay: `${i * 300 + 500}ms` }}
                  >
                    {phase.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-14 reveal-on-scroll" style={{ transitionDelay: '1200ms' }}>
            <Link
              href="/advisory"
              className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-[#4A6FA5] hover:text-[#001A57] transition-colors group"
            >
              See how we work{' '}
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                &#8594;
              </span>
            </Link>
          </div>
        </div>
      </section>

      <DiagonalCreamToNavy />

      {/* ── 5. Social Proof ──────────────────────────────────── */}
      <section className="bg-[#001A57] py-20 lg:py-24 px-6 relative overflow-hidden">
        <NetworkNodeBg opacity={0.05} />

        <div className="max-w-4xl mx-auto text-center relative">
          <div
            className="absolute -top-4 left-1/2 -translate-x-1/2 font-serif leading-none text-[#4A6FA5] select-none pointer-events-none"
            style={{ fontSize: '10rem', opacity: 0.15 }}
            aria-hidden="true"
          >
            &ldquo;
          </div>

          <figure className="relative z-10">
            <blockquote className="reveal-on-scroll">
              <p className="font-[family-name:var(--font-raleway)] text-xl lg:text-2xl xl:text-[1.6rem] font-semibold text-white leading-relaxed italic">
                &ldquo;Your people-first approach was very refreshing. I appreciated your thoughts about how tasks that can be automated shouldn&rsquo;t always be automated.&rdquo;
              </p>
            </blockquote>
            <figcaption
              className="font-[family-name:var(--font-montserrat)] text-white/50 text-sm tracking-widest uppercase mt-8 reveal-on-scroll"
              style={{ transitionDelay: '300ms' }}
            >
              <cite className="not-italic">Director of Finance, Mid-Market Organization</cite>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── 6. Bottom CTA (continuous navy) ───────────────────── */}
      <section className="bg-[#001A57] pb-12 lg:pb-14 pt-2 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="h-px w-16 bg-white/15 mx-auto mb-12" />
          <h2
            className="font-[family-name:var(--font-raleway)] font-bold text-white mb-8 reveal-on-scroll"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
          >
            Clarity starts with a single conversation.
          </h2>
          <Link
            href="/lets-talk"
            className="btn-primary text-base px-8 py-4 hover-lift reveal-on-scroll"
            style={{ transitionDelay: '200ms' }}
          >
            Request a Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
