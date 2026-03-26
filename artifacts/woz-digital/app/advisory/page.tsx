import type { Metadata } from 'next';
import Link from 'next/link';
import { WaveNavyToCream, DiagonalCreamToNavy } from '@/components/Dividers';
import FloatingPaths from '@/components/ui/FloatingPaths';

export const metadata: Metadata = {
  title: 'How We Help',
  description:
    'The WOZ Approach: three phases of AI adoption from individual confidence to organization-wide transformation. Woz Digital works with executive leaders through every stage.',
};

function WarmUpIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="48" cy="48" r="8" stroke="#4A6FA5" strokeWidth="1.5" />
      <circle cx="48" cy="48" r="4" fill="#4A6FA5" fillOpacity="0.35" />
      <line x1="48" y1="40" x2="48" y2="16" stroke="#4A6FA5" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="48" y1="56" x2="48" y2="80" stroke="#4A6FA5" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="40" y1="48" x2="16" y2="48" stroke="#4A6FA5" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="56" y1="48" x2="80" y2="48" stroke="#4A6FA5" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="48" cy="12" r="4" stroke="#4A6FA5" strokeWidth="1.2" />
      <circle cx="48" cy="84" r="4" stroke="#4A6FA5" strokeWidth="1.2" />
      <circle cx="12" cy="48" r="4" stroke="#4A6FA5" strokeWidth="1.2" />
      <circle cx="84" cy="48" r="4" stroke="#4A6FA5" strokeWidth="1.2" />
      <circle cx="48" cy="48" r="20" stroke="#4A6FA5" strokeWidth="0.6" strokeOpacity="0.3" />
      <circle cx="48" cy="48" r="32" stroke="#4A6FA5" strokeWidth="0.4" strokeOpacity="0.15" />
    </svg>
  );
}

function OperateIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="76" r="5" stroke="#566B68" strokeWidth="1.5" />
      <circle cx="48" cy="16" r="5" stroke="#566B68" strokeWidth="1.5" />
      <circle cx="76" cy="76" r="5" stroke="#566B68" strokeWidth="1.5" />
      <line x1="23" y1="73" x2="45" y2="21" stroke="#566B68" strokeWidth="1.2" />
      <line x1="51" y1="21" x2="73" y2="73" stroke="#566B68" strokeWidth="1.2" />
      <line x1="25" y1="76" x2="71" y2="76" stroke="#566B68" strokeWidth="1.2" />
      <circle cx="34" cy="46" r="3" stroke="#566B68" strokeWidth="1.1" strokeOpacity="0.6" />
      <circle cx="62" cy="46" r="3" stroke="#566B68" strokeWidth="1.1" strokeOpacity="0.6" />
      <circle cx="48" cy="68" r="3" stroke="#566B68" strokeWidth="1.1" strokeOpacity="0.6" />
      <line x1="34" y1="46" x2="48" y2="68" stroke="#566B68" strokeWidth="0.8" strokeOpacity="0.45" />
      <line x1="62" y1="46" x2="48" y2="68" stroke="#566B68" strokeWidth="0.8" strokeOpacity="0.45" />
      <line x1="34" y1="46" x2="62" y2="46" stroke="#566B68" strokeWidth="0.8" strokeOpacity="0.45" />
      <circle cx="48" cy="46" r="4" fill="#566B68" fillOpacity="0.2" stroke="#566B68" strokeWidth="0.8" strokeOpacity="0.4" />
    </svg>
  );
}

function ZoomIcon() {
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="48" cy="48" r="6" fill="#001A57" fillOpacity="0.25" stroke="#001A57" strokeWidth="1.5" />
      <circle cx="14" cy="30" r="3.5" stroke="#001A57" strokeWidth="1.2" />
      <circle cx="82" cy="30" r="3.5" stroke="#001A57" strokeWidth="1.2" />
      <circle cx="14" cy="66" r="3.5" stroke="#001A57" strokeWidth="1.2" />
      <circle cx="82" cy="66" r="3.5" stroke="#001A57" strokeWidth="1.2" />
      <circle cx="48" cy="8" r="3.5" stroke="#001A57" strokeWidth="1.2" />
      <circle cx="48" cy="88" r="3.5" stroke="#001A57" strokeWidth="1.2" />
      <line x1="44" y1="44" x2="17" y2="32" stroke="#001A57" strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="52" y1="44" x2="79" y2="32" stroke="#001A57" strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="44" y1="52" x2="17" y2="64" stroke="#001A57" strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="52" y1="52" x2="79" y2="64" stroke="#001A57" strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="48" y1="42" x2="48" y2="12" stroke="#001A57" strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="48" y1="54" x2="48" y2="84" stroke="#001A57" strokeWidth="0.9" strokeOpacity="0.5" />
      <line x1="14" y1="30" x2="14" y2="66" stroke="#001A57" strokeWidth="0.6" strokeOpacity="0.3" />
      <line x1="82" y1="30" x2="82" y2="66" stroke="#001A57" strokeWidth="0.6" strokeOpacity="0.3" />
      <line x1="14" y1="30" x2="48" y2="8" stroke="#001A57" strokeWidth="0.6" strokeOpacity="0.3" />
      <line x1="82" y1="30" x2="48" y2="8" stroke="#001A57" strokeWidth="0.6" strokeOpacity="0.3" />
    </svg>
  );
}

export default function AdvisoryPage() {
  return (
    <>
      {/* ── 1. Hero ──────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-[#001A57] pt-36 pb-24 px-6">
        <div className="absolute inset-0">
          <FloatingPaths position={1} />
          <FloatingPaths position={-1} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            How We Help
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-6xl text-white mb-8 max-w-3xl leading-tight">
            AI transformation isn&rsquo;t a project. It&rsquo;s a sequence of the right moves at the right time.
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl leading-relaxed">
            We work with leaders through three phases of AI adoption, from building
            individual confidence all the way to organization-wide transformation. Here&rsquo;s how we do it.
          </p>
        </div>
      </section>

      <WaveNavyToCream />

      {/* ── 2. WOZ Approach Intro ────────────────────────────── */}
      <section className="bg-[#FAFBF3] pt-16 pb-4 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-3">
              Our Methodology
            </p>
            <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl lg:text-4xl text-[#001A57] mb-6">
              The WOZ Approach
            </h2>
            <p className="font-[family-name:var(--font-montserrat)] text-base text-[#595959] max-w-2xl mx-auto leading-relaxed">
              Three phases of AI adoption. Each engagement begins where you are and builds toward where you need to be.
            </p>
          </div>

          {/* Phase progress indicator */}
          <div className="max-w-xl mx-auto mb-4 relative">
            {/* Connecting line behind circles */}
            <div
              className="absolute top-6 left-[16.7%] right-[16.7%] h-px"
              style={{ background: 'linear-gradient(to right, #4A6FA5, #566B68, #001A57)' }}
              aria-hidden="true"
            />
            <div className="grid grid-cols-3">
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-[family-name:var(--font-raleway)] font-bold text-xl text-white shadow-sm relative z-10"
                  style={{ background: '#4A6FA5' }}
                >
                  W
                </div>
                <span className="font-[family-name:var(--font-montserrat)] text-xs text-[#4A6FA5] font-medium">Warm-Up</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-[family-name:var(--font-raleway)] font-bold text-xl text-white shadow-sm relative z-10"
                  style={{ background: '#566B68' }}
                >
                  O
                </div>
                <span className="font-[family-name:var(--font-montserrat)] text-xs text-[#566B68] font-medium">Operate</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-[family-name:var(--font-raleway)] font-bold text-xl text-white shadow-sm relative z-10"
                  style={{ background: '#001A57' }}
                >
                  Z
                </div>
                <span className="font-[family-name:var(--font-montserrat)] text-xs text-[#001A57] font-medium">Zoom</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Phase 1: Warm-Up ──────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-24 lg:py-36 px-6 relative overflow-hidden">
        {/* Ghosted phase number */}
        <div
          className="absolute -top-6 right-0 font-[family-name:var(--font-raleway)] font-bold leading-none select-none pointer-events-none pr-6"
          style={{ fontSize: 'clamp(8rem, 18vw, 18rem)', color: '#4A6FA5', opacity: 0.06 }}
          aria-hidden="true"
        >
          01
        </div>

        <div className="max-w-7xl mx-auto relative">
          {/* Phase label */}
          <div className="flex items-center gap-3 mb-14 reveal-on-scroll">
            <div className="h-px w-10" style={{ background: '#4A6FA5' }} />
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5]">
              Phase 01
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-10 lg:gap-20 items-start">
            {/* Left: SVG icon */}
            <div className="reveal-on-scroll lg:pt-2">
              <WarmUpIcon />
            </div>

            {/* Right: Content */}
            <div>
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-5xl lg:text-6xl text-[#001A57] mb-4 reveal-on-scroll">
                Warm-Up
              </h2>
              <div className="h-1 w-16 rounded-full mb-8 reveal-on-scroll" style={{ background: '#4A6FA5' }} />
              <p className="font-[family-name:var(--font-montserrat)] text-base lg:text-lg leading-relaxed mb-14 reveal-on-scroll" style={{ color: '#4A6FA5' }}>
                It starts when one person has a real win on real work. That confidence is what makes everything else possible.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Service: AI Workshop */}
                <div className="bg-white border border-[#001A57]/8 rounded-lg p-7 hover-lift reveal-on-scroll">
                  <div className="mb-4">
                    <span
                      className="inline-block px-3 py-1 text-xs font-medium font-[family-name:var(--font-montserrat)] rounded-full tracking-wide"
                      style={{ background: '#4A6FA518', color: '#4A6FA5' }}
                    >
                      Half-day or full-day
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-raleway)] font-bold text-xl text-[#001A57] mb-3 leading-snug">
                    AI Workshop &amp; Training
                  </h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed mb-6">
                    Hands-on sessions designed for teams that have tools they aren&rsquo;t using, or leaders who need their people up to speed fast. Includes keynote-style delivery and practical exercises.
                  </p>
                  <div>
                    <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-widest text-[#595959] mb-3">
                      Outcomes
                    </p>
                    <ul className="flex flex-col gap-2">
                      {[
                        'Shared AI vocabulary across the team',
                        'Immediate confidence with tools already available',
                        'Clear picture of quick wins hiding in plain sight',
                      ].map((o) => (
                        <li
                          key={o}
                          className="flex items-start gap-3 font-[family-name:var(--font-montserrat)] text-sm text-[#333333]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: '#4A6FA5' }} />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Service: Executive Briefing */}
                <div className="bg-white border border-[#001A57]/8 rounded-lg p-7 hover-lift reveal-on-scroll">
                  <div className="mb-4">
                    <span
                      className="inline-block px-3 py-1 text-xs font-medium font-[family-name:var(--font-montserrat)] rounded-full tracking-wide"
                      style={{ background: '#4A6FA518', color: '#4A6FA5' }}
                    >
                      Focused session
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-raleway)] font-bold text-xl text-[#001A57] mb-3 leading-snug">
                    Executive Briefing
                  </h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed mb-6">
                    A decision-framing session for leadership teams. Not a demo day. A structured session that builds alignment before any commitment is made.
                  </p>
                  <div>
                    <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-widest text-[#595959] mb-3">
                      Outcomes
                    </p>
                    <ul className="flex flex-col gap-2">
                      {[
                        'Leadership alignment on AI priorities',
                        'Clear go/no-go framework for AI investments',
                        'Board-ready narrative on your AI position',
                      ].map((o) => (
                        <li
                          key={o}
                          className="flex items-start gap-3 font-[family-name:var(--font-montserrat)] text-sm text-[#333333]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: '#4A6FA5' }} />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Phase 2: Operate ──────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-24 lg:py-36 px-6 relative overflow-hidden border-t border-[#001A57]/8">
        {/* Ghosted phase number */}
        <div
          className="absolute -top-6 left-0 font-[family-name:var(--font-raleway)] font-bold leading-none select-none pointer-events-none pl-6"
          style={{ fontSize: 'clamp(8rem, 18vw, 18rem)', color: '#566B68', opacity: 0.06 }}
          aria-hidden="true"
        >
          02
        </div>

        <div className="max-w-7xl mx-auto relative">
          {/* Phase label */}
          <div className="flex items-center gap-3 mb-14 reveal-on-scroll">
            <div className="h-px w-10" style={{ background: '#566B68' }} />
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68]">
              Phase 02
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_120px] gap-10 lg:gap-20 items-start">
            {/* Left: Content */}
            <div>
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-5xl lg:text-6xl text-[#001A57] mb-4 reveal-on-scroll">
                Operate
              </h2>
              <div className="h-1 w-16 rounded-full mb-8 reveal-on-scroll" style={{ background: '#566B68' }} />
              <p className="font-[family-name:var(--font-montserrat)] text-base lg:text-lg leading-relaxed mb-14 reveal-on-scroll" style={{ color: '#566B68' }}>
                One person using AI well is 10x. Ten people is 100x. The gap between them isn&rsquo;t technology. It&rsquo;s change management.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Service: Discovery + Pilot */}
                <div className="bg-white border border-[#001A57]/8 rounded-lg p-7 hover-lift reveal-on-scroll">
                  <div className="mb-4">
                    <span
                      className="inline-block px-3 py-1 text-xs font-medium font-[family-name:var(--font-montserrat)] rounded-full tracking-wide"
                      style={{ background: '#566B6818', color: '#566B68' }}
                    >
                      6-week engagement
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-raleway)] font-bold text-xl text-[#001A57] mb-3 leading-snug">
                    Discovery + Pilot
                  </h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed mb-6">
                    Assess your highest-leverage opportunities, architect a solution, and prove it works. Measurable results your team can see.
                  </p>
                  <div>
                    <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-widest text-[#595959] mb-3">
                      Outcomes
                    </p>
                    <ul className="flex flex-col gap-2">
                      {[
                        'Validated AI use case with real data',
                        'Internal buy-in built on proof, not promises',
                        'Clear roadmap for what to scale next',
                      ].map((o) => (
                        <li
                          key={o}
                          className="flex items-start gap-3 font-[family-name:var(--font-montserrat)] text-sm text-[#333333]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: '#566B68' }} />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Service: AI Asset Factory */}
                <div className="bg-white border border-[#001A57]/8 rounded-lg p-7 hover-lift reveal-on-scroll">
                  <div className="mb-4">
                    <span
                      className="inline-block px-3 py-1 text-xs font-medium font-[family-name:var(--font-montserrat)] rounded-full tracking-wide"
                      style={{ background: '#566B6818', color: '#566B68' }}
                    >
                      Sprint-based
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-raleway)] font-bold text-xl text-[#001A57] mb-3 leading-snug">
                    AI Asset Factory
                  </h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed mb-6">
                    Automations, agents, custom GPTs, workflows. For organizations past discovery with a backlog of use cases ready to execute.
                  </p>
                  <div>
                    <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-widest text-[#595959] mb-3">
                      Outcomes
                    </p>
                    <ul className="flex flex-col gap-2">
                      {[
                        'Production-ready AI assets delivered in focused sprints',
                        'Measurable impact per build',
                        'Compounding operational advantage',
                      ].map((o) => (
                        <li
                          key={o}
                          className="flex items-start gap-3 font-[family-name:var(--font-montserrat)] text-sm text-[#333333]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: '#566B68' }} />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: SVG icon */}
            <div className="reveal-on-scroll lg:pt-2 hidden lg:block">
              <OperateIcon />
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Phase 3: Zoom ─────────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-24 lg:py-36 px-6 relative overflow-hidden border-t border-[#001A57]/8">
        {/* Ghosted phase number */}
        <div
          className="absolute -top-6 right-0 font-[family-name:var(--font-raleway)] font-bold leading-none select-none pointer-events-none pr-6"
          style={{ fontSize: 'clamp(8rem, 18vw, 18rem)', color: '#001A57', opacity: 0.05 }}
          aria-hidden="true"
        >
          03
        </div>

        <div className="max-w-7xl mx-auto relative">
          {/* Phase label */}
          <div className="flex items-center gap-3 mb-14 reveal-on-scroll">
            <div className="h-px w-10" style={{ background: '#001A57' }} />
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#001A57]">
              Phase 03
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-10 lg:gap-20 items-start">
            {/* Left: SVG icon */}
            <div className="reveal-on-scroll lg:pt-2">
              <ZoomIcon />
            </div>

            {/* Right: Content */}
            <div>
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-5xl lg:text-6xl text-[#001A57] mb-4 reveal-on-scroll">
                Zoom
              </h2>
              <div className="h-1 w-16 rounded-full mb-8 reveal-on-scroll" style={{ background: '#001A57' }} />
              <p className="font-[family-name:var(--font-montserrat)] text-base lg:text-lg leading-relaxed mb-14 reveal-on-scroll" style={{ color: '#001A57', opacity: 0.65 }}>
                AI isn&rsquo;t a separate initiative anymore. It&rsquo;s how your organization runs. Now the question is: what can you do that no one else in your industry can?
              </p>

              {/* Single service: Fractional AI Leadership (full width) */}
              <div className="bg-white border border-[#001A57]/8 rounded-lg p-8 lg:p-10 hover-lift reveal-on-scroll">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-start">
                  <div>
                    <div className="mb-4">
                      <span
                        className="inline-block px-3 py-1 text-xs font-medium font-[family-name:var(--font-montserrat)] rounded-full tracking-wide"
                        style={{ background: '#001A5712', color: '#001A57' }}
                      >
                        Ongoing partnership
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] mb-3 leading-snug">
                      Fractional AI Leadership
                    </h3>
                    <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed">
                      Full embedded Chief AI Officer support: building, governing, and coaching across the organization. For companies serious about sustained transformation, not one-off projects.
                    </p>
                  </div>
                  <div className="md:w-64 shrink-0">
                    <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-widest text-[#595959] mb-3">
                      Outcomes
                    </p>
                    <ul className="flex flex-col gap-2">
                      {[
                        'AI governance and strategy at the executive level',
                        'Cross-department AI coordination',
                        'Sustainable capability that outlasts any single engagement',
                      ].map((o) => (
                        <li
                          key={o}
                          className="flex items-start gap-3 font-[family-name:var(--font-montserrat)] text-sm text-[#333333]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-[#001A57]" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DiagonalCreamToNavy />

      {/* ── 6. Closing CTA (page-specific, compressed) ───────── */}
      <section className="bg-[#001A57] py-10 lg:py-14 px-6">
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
