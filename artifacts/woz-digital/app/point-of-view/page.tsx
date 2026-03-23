import type { Metadata } from 'next';
import Link from 'next/link';
import { WaveNavyToCream, DiagonalCreamToNavy, ArcNavyToCream } from '@/components/Dividers';

export const metadata: Metadata = {
  title: 'What We Believe',
  description:
    "Woz Digital's perspective on AI strategy, executive decision-making, and the forces reshaping industries.",
};

function HeroNetworkSVG() {
  return (
    <svg
      className="absolute right-0 top-0 h-full w-1/2 pointer-events-none select-none"
      viewBox="0 0 500 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="xMaxYMid slice"
    >
      <circle cx="120" cy="80" r="6" fill="white" fillOpacity="0.12" />
      <circle cx="280" cy="50" r="4" fill="white" fillOpacity="0.10" />
      <circle cx="400" cy="120" r="7" fill="white" fillOpacity="0.14" />
      <circle cx="350" cy="250" r="5" fill="white" fillOpacity="0.11" />
      <circle cx="180" cy="200" r="8" fill="white" fillOpacity="0.13" />
      <circle cx="450" cy="300" r="4" fill="white" fillOpacity="0.09" />
      <circle cx="100" cy="320" r="5" fill="white" fillOpacity="0.10" />
      <circle cx="260" cy="340" r="6" fill="white" fillOpacity="0.12" />
      <circle cx="320" cy="150" r="3" fill="white" fillOpacity="0.08" />
      <line x1="120" y1="80" x2="280" y2="50" stroke="white" strokeWidth="0.8" strokeOpacity="0.10" />
      <line x1="280" y1="50" x2="400" y2="120" stroke="white" strokeWidth="0.8" strokeOpacity="0.10" />
      <line x1="400" y1="120" x2="350" y2="250" stroke="white" strokeWidth="0.8" strokeOpacity="0.08" />
      <line x1="180" y1="200" x2="350" y2="250" stroke="white" strokeWidth="0.8" strokeOpacity="0.10" />
      <line x1="120" y1="80" x2="180" y2="200" stroke="white" strokeWidth="0.8" strokeOpacity="0.08" />
      <line x1="350" y1="250" x2="450" y2="300" stroke="white" strokeWidth="0.8" strokeOpacity="0.09" />
      <line x1="180" y1="200" x2="260" y2="340" stroke="white" strokeWidth="0.8" strokeOpacity="0.08" />
      <line x1="100" y1="320" x2="260" y2="340" stroke="white" strokeWidth="0.8" strokeOpacity="0.09" />
      <line x1="280" y1="50" x2="320" y2="150" stroke="white" strokeWidth="0.6" strokeOpacity="0.07" />
      <line x1="320" y1="150" x2="350" y2="250" stroke="white" strokeWidth="0.6" strokeOpacity="0.07" />
      <circle cx="120" cy="80" r="18" stroke="white" strokeWidth="0.5" strokeOpacity="0.06" />
      <circle cx="180" cy="200" r="24" stroke="white" strokeWidth="0.4" strokeOpacity="0.05" />
      <circle cx="400" cy="120" r="20" stroke="white" strokeWidth="0.4" strokeOpacity="0.05" />
    </svg>
  );
}

function ThesisGeometricSVG() {
  return (
    <svg
      className="absolute bottom-0 right-0 w-[400px] h-[400px] pointer-events-none select-none"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="400,400 250,400 400,220"
        fill="#4A6FA5"
        fillOpacity="0.06"
      />
      <polygon
        points="400,350 300,400 400,280"
        fill="#4A6FA5"
        fillOpacity="0.04"
      />
      <line x1="280" y1="400" x2="400" y2="250" stroke="#4A6FA5" strokeWidth="0.6" strokeOpacity="0.08" />
    </svg>
  );
}

const pillars = [
  {
    number: '01',
    title: "Your competitive advantage isn't automatable.",
    body: "The biggest risk in AI isn't falling behind. It's automating away the things that make you different. If you can hand your edge to a machine, so can your competitor. The organizations that win with AI aren't the ones replacing the most people. They're the ones making their people impossible to replicate and using AI to serve their customers better than anyone else can. That's where real competitive advantage lives. Not in efficiency. In experience.",
    borderColor: '#566B68',
  },
  {
    number: '02',
    title: 'We build capability, not dependency.',
    body: "Most consultancies build lock-in. We build teams that don't need us to function. Every engagement is designed to transfer knowledge, not hoard it. We teach your people how to think about AI, how to use it, and how to keep getting better at it after we leave. You don't need a guide to climb the mountain. But the right guide gets you there faster, safer, and seeing things you'd miss on your own. That's the relationship we want.",
    borderColor: '#4A6FA5',
  },
  {
    number: '03',
    title: 'Leadership is the bottleneck, not technology.',
    body: "Every organization has access to the same AI tools. The difference is who's leading the charge. The companies that struggle with AI aren't the ones with the wrong platform or the wrong budget. They're the ones where the people making decisions weren't equipped to lead through the shift. AI doesn't need a better tech stack. It needs leaders who know what questions to ask, when to move, and how to bring their people with them.",
    borderColor: '#001A57',
  },
  {
    number: '04',
    title: 'Prove it before you scale it.',
    body: "The organizations that win with AI aren't the ones with the biggest pilots. They're the ones with the clearest proof. Start small. Measure what actually happened. Then scale what works. Most AI roadmaps are built on assumptions. Ours are built on results. Every engagement starts with something real, something measurable, and something your team can point to and say \"that worked\" before we ever talk about what's next.",
    borderColor: '#566B68',
  },
];

const wozPhases = [
  {
    letter: 'W',
    phase: 'Warm-Up',
    color: '#4A6FA5',
    label: 'Individual Adoption',
    body: "Every transformation starts with one person having a moment where AI clicks. Not a demo. Not a slide deck. A real win on real work. That's what Warm-Up is about. We help individuals cut through the noise, stop experimenting aimlessly, and start seeing results they can feel. The confidence that comes from that first win is what makes everything else possible. Without it, nothing scales.",
  },
  {
    letter: 'O',
    phase: 'Operate',
    color: '#566B68',
    label: 'Team & Department Scaling',
    body: "Getting one person to use AI well is a 10x improvement. Getting ten people there is 100x. But the gap between those two isn't technology. It's change management. Operate is where individual wins become organizational capability. We help you take what works and scale it across teams, departments, and workflows. This is where most companies stall, because scaling AI requires a fundamentally different skillset than adopting it. The ROI that compounds here is what makes everything else worth it.",
  },
  {
    letter: 'Z',
    phase: 'Zoom',
    color: '#001A57',
    label: 'Organization-Wide Transformation',
    body: "By this point, AI isn't a separate initiative anymore. It's just how your organization runs. Your teams are adopted. Your workflows are scaling. Now the question becomes: what can we do that nobody else in our industry is doing? Zoom is where AI becomes a creative advantage. Finding non-obvious applications, staying ahead of competitors, and building the kind of capabilities that make your organization unmatchable. Anyone can get to good enough. This is where you get to world-class.",
  },
];

const articles = [
  {
    tag: 'Strategy',
    date: 'March 2026',
    title: 'Why Your AI Roadmap Is a Fiction',
    excerpt:
      "Most AI roadmaps are written to manage optics, not to drive decisions. Here's what a real strategic orientation looks like.",
  },
  {
    tag: 'Leadership',
    date: 'February 2026',
    title: "The Executive's Dilemma: Conviction Without Certainty",
    excerpt:
      "The organizations moving fastest on AI aren't the ones with more data. They're the ones whose leaders learned to act on incomplete information.",
  },
  {
    tag: 'Markets',
    date: 'February 2026',
    title: 'Eighteen Months: The Closing Window for AI Advantage',
    excerpt:
      'Competitive moats are forming right now, in real time. The executives who act with conviction in the next 18 months will define their industries.',
  },
];

export default function PointOfViewPage() {
  return (
    <>
      {/* ── 1. Hero ─────────────────────────────────────────── */}
      <section className="bg-[#001A57] pt-36 pb-24 px-6 relative overflow-hidden">
        <HeroNetworkSVG />
        <div className="max-w-7xl mx-auto relative z-10 hero-scroll-fade">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            What We Believe
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-6xl text-white mb-8 max-w-2xl leading-tight">
            Where we stand on AI.
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base lg:text-lg max-w-xl leading-relaxed">
            Most AI advice is built for technologists. This is built for the leaders who have to make the call.
          </p>
        </div>
      </section>

      <WaveNavyToCream />

      {/* ── 2. Our Thesis ──────────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6 relative overflow-hidden">
        <ThesisGeometricSVG />
        <div className="max-w-3xl mx-auto relative z-10">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-6">
            Our Thesis
          </p>
          <div className="space-y-6">
            <p className="font-[family-name:var(--font-raleway)] text-xl lg:text-2xl text-[#001A57] leading-relaxed font-semibold reveal-on-scroll">
              AI doesn&rsquo;t fail because of technology. It fails because no one in the room knew what to ask. We start there.
            </p>
            <p
              className="font-[family-name:var(--font-montserrat)] text-base text-[#333333] leading-relaxed reveal-on-scroll"
              style={{ transitionDelay: '100ms' }}
            >
              Most companies are experimenting with AI. Very few are taking advantage of it to actually transform. The gap isn&rsquo;t budget and it isn&rsquo;t technology. It&rsquo;s leadership. Every failed implementation we&rsquo;ve seen had one thing in common: decisions were delegated to people who couldn&rsquo;t afford to say &ldquo;I don&rsquo;t know.&rdquo; The tool worked fine. The strategy behind it didn&rsquo;t exist.
            </p>
            <p
              className="font-[family-name:var(--font-montserrat)] text-base text-[#333333] leading-relaxed reveal-on-scroll"
              style={{ transitionDelay: '200ms' }}
            >
              The ability to use AI is becoming table stakes. Every team will eventually have access to the same tools and the same capabilities. What separates the organizations that win isn&rsquo;t adoption. It&rsquo;s what happens after adoption. Can you take what works for one person and scale it across ten? Can you move from individual productivity to organizational intelligence? That&rsquo;s not a technology problem. That&rsquo;s a leadership problem, and it demands a fundamentally different skillset than buying software.
            </p>
            <p
              className="font-[family-name:var(--font-montserrat)] text-base text-[#333333] leading-relaxed reveal-on-scroll"
              style={{ transitionDelay: '300ms' }}
            >
              But there&rsquo;s a trap on the other side too. Organizations that automate without thinking are replacing the very things that make them competitive. If you can automate your advantage, so can everyone else. The goal isn&rsquo;t to remove humans from the equation. It&rsquo;s to make your people so much better that no one can replicate what they do. AI should amplify what makes your organization valuable, not erase it.
            </p>
            <p
              className="font-[family-name:var(--font-montserrat)] text-base text-[#333333] leading-relaxed reveal-on-scroll"
              style={{ transitionDelay: '400ms' }}
            >
              The executives who act with clarity right now will define their industries for the next decade. Not because they moved fastest, but because they asked better questions, built proof before they scaled, and treated AI as a leadership discipline, not an IT project.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. Core Beliefs (4 cards) ───────────────────────── */}
      <section className="bg-[#FAFBF3] pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="border-t border-[#001A57]/10 pt-16">
            <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-10 text-center">
              Core Beliefs
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((p, i) => (
                <div
                  key={p.number}
                  className="bg-white border border-[#001A57]/8 rounded-lg p-7 hover-lift reveal-on-scroll"
                  style={{
                    borderTopWidth: '4px',
                    borderTopColor: p.borderColor,
                    transitionDelay: `${i * 120}ms`,
                  }}
                >
                  <div className="font-[family-name:var(--font-raleway)] font-bold text-5xl text-[#001A57]/10 mb-4 leading-none">
                    {p.number}
                  </div>
                  <h3 className="font-[family-name:var(--font-raleway)] font-bold text-lg text-[#001A57] mb-3 leading-snug">
                    {p.title}
                  </h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. The WOZ Approach ─────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6 border-t border-[#001A57]/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center">
            <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-3">
              Our Methodology
            </p>
            <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl lg:text-4xl text-[#001A57]">
              The WOZ Approach
            </h2>
            <p className="font-[family-name:var(--font-montserrat)] text-[#595959] text-base mt-4 max-w-xl mx-auto leading-relaxed">
              A three-phase path from individual hesitation to organization-wide transformation.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-0">
            {/* Connecting line (md+) with progressive thickness */}
            <svg
              className="hidden md:block absolute top-[3.25rem] left-[calc(16.66%+1.5rem)] right-[calc(16.66%+1.5rem)] h-[6px] overflow-visible"
              viewBox="0 0 1000 6"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ width: 'calc(66.66% - 3rem)' }}
            >
              <defs>
                <linearGradient id="wozLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4A6FA5" />
                  <stop offset="50%" stopColor="#566B68" />
                  <stop offset="100%" stopColor="#001A57" />
                </linearGradient>
              </defs>
              <polygon points="0,2 1000,0 1000,6 0,4" fill="url(#wozLineGrad)" />
            </svg>

            {wozPhases.map((phase, i) => {
              const isOperate = phase.letter === 'O';
              const circleSize = isOperate ? 'w-[7rem] h-[7rem]' : 'w-24 h-24';
              const textSize = isOperate ? 'text-5xl' : 'text-4xl';

              return (
                <div
                  key={phase.letter}
                  className="relative flex flex-col items-center text-center px-6 pb-10 md:pb-0 reveal-on-scroll"
                  style={{ transitionDelay: `${i * 200}ms` }}
                >
                  {/* Phase circle */}
                  <div
                    className={`relative z-10 ${circleSize} rounded-full flex items-center justify-center mb-6 shadow-sm`}
                    style={{ background: phase.color }}
                  >
                    <span
                      className={`font-[family-name:var(--font-raleway)] font-bold ${textSize} text-white`}
                    >
                      {phase.letter}
                    </span>
                  </div>

                  {/* Connector arrow between cards (mobile only) */}
                  {i < wozPhases.length - 1 && (
                    <div className="md:hidden text-[#001A57]/25 text-2xl mb-6" aria-hidden="true">&#8595;</div>
                  )}

                  {/* Label chip */}
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium font-[family-name:var(--font-montserrat)] tracking-wide mb-3"
                    style={{ background: `${phase.color}18`, color: phase.color }}
                  >
                    {phase.label}
                  </span>

                  <h3 className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] mb-3">
                    {phase.phase}
                  </h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed max-w-xs mx-auto">
                    {phase.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <DiagonalCreamToNavy />

      {/* ── 5. Quote Band ──────────────────────────────────── */}
      <section className="bg-[#001A57] py-24 lg:py-32 px-6">
        <figure className="max-w-4xl mx-auto text-center">
          <blockquote className="font-[family-name:var(--font-raleway)] text-2xl lg:text-3xl xl:text-4xl font-bold text-white leading-tight mb-8 reveal-on-scroll">
            <p>&ldquo;Woz Digital helped us unlock a common framework for how our leadership team thinks and talks about AI. We finally have a shared foundation to build from.&rdquo;</p>
          </blockquote>
          <figcaption className="font-[family-name:var(--font-montserrat)] text-white/50 text-sm tracking-widest uppercase reveal-on-scroll" style={{ transitionDelay: '150ms' }}>
            <cite className="not-italic">CEO, Mid-Market Organization</cite>
          </figcaption>
        </figure>
      </section>

      <ArcNavyToCream />

      {/* ── 6. Article Cards ────────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-3">
              Recent Thinking
            </p>
            <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl text-[#001A57]">
              From Our Desk
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article, i) => (
              <article
                key={i}
                className="bg-white border border-[#001A57]/8 rounded-lg p-8 hover-lift reveal-on-scroll flex flex-col"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-block px-3 py-1 bg-[#001A57]/6 text-[#001A57] font-[family-name:var(--font-montserrat)] text-xs font-medium rounded-full tracking-wide">
                    {article.tag}
                  </span>
                  <span className="font-[family-name:var(--font-montserrat)] text-xs text-[#595959]">
                    {article.date}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-raleway)] font-bold text-xl text-[#001A57] mb-3 leading-snug flex-1">
                  {article.title}
                </h3>
                <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed mb-6">
                  {article.excerpt}
                </p>
                <Link href="#" className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-[#4A6FA5] hover:text-[#001A57] transition-colors">
                  Read more &#8594;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Bottom CTA (Executive AI Advisory) ──────────── */}
      <section className="bg-[#001A57] py-10 lg:py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl md:text-3xl text-white mb-5 leading-tight reveal-on-scroll">
            There&rsquo;s a deeper level of partnership for the leaders who want it.
          </h2>
          <p className="font-[family-name:var(--font-montserrat)] text-white/60 text-sm leading-relaxed mb-8 max-w-2xl mx-auto reveal-on-scroll" style={{ transitionDelay: '100ms' }}>
            Executive AI Advisory is how we work with leaders who want ongoing strategic clarity, not just a project. A private, confidential relationship built around your business, your decisions, and your pace. No implementation. No deliverables. Just the thinking partner most executives wish they had as AI reshapes their industry.
          </p>
          <Link
            href="#"
            className="btn-primary text-base px-8 py-4 hover-lift reveal-on-scroll"
            style={{ transitionDelay: '200ms' }}
          >
            Download the Executive AI Advisory Overview
          </Link>
        </div>
      </section>
    </>
  );
}
