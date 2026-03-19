import type { Metadata } from 'next';
import { WaveNavyToCream, DiagonalCreamToNavy, ArcNavyToCream } from '@/components/Dividers';
import FooterCTABand from '@/components/FooterCTABand';

export const metadata: Metadata = {
  title: 'What We Believe',
  description:
    "Woz Digital's perspective on AI strategy, executive decision-making, and the forces reshaping industries.",
};

const pillars = [
  {
    number: '01',
    title: 'Human-First AI',
    body: "AI should amplify what makes your people valuable, not replace it. We teach, not replace. We build capability, not dependency. The leaders who understand this will build teams that outlast every technology cycle.",
  },
  {
    number: '02',
    title: 'Operational Intelligence',
    body: "The real ROI of AI isn't automation — it's better decisions, faster. When AI is embedded in how work actually happens, everything compounds. Speed improves. Costs shrink. And your best people stop drowning in noise.",
  },
  {
    number: '03',
    title: 'Prove It First',
    body: "Start with singles, not grand slams. Build small, measure real results, then scale what works. The organizations that win with AI aren't the ones with the biggest pilots — they're the ones with the clearest proof.",
  },
  {
    number: '04',
    title: 'Vendor Neutrality',
    body: "We don't sell software. We sell clarity. The best AI strategy isn't about picking the right vendor — it's about knowing what to ask for. Our independence is the only thing that makes our advice worth taking.",
  },
];

const wozPhases = [
  {
    letter: 'W',
    phase: 'Warm-Up',
    color: '#4A6FA5',
    label: 'Individual Adoption',
    body: 'Help people get comfortable with AI tools and start seeing personal wins. Build confidence before you build scale. This is where mindset shifts happen.',
  },
  {
    letter: 'O',
    phase: 'Operate',
    color: '#566B68',
    label: 'Team & Department Scaling',
    body: "Embed AI into how work actually gets done — workflows, decisions, collaboration. This is where operational intelligence compounds and real ROI becomes visible.",
  },
  {
    letter: 'Z',
    phase: 'Zoom',
    color: '#001A57',
    label: 'Organization-Wide Transformation',
    body: "Connect the dots across departments. AI becomes part of how the company thinks, not just how individuals work. Strategy and execution finally speak the same language.",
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
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            What We Believe
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white mb-6 max-w-2xl leading-tight">
            What we actually think about AI.
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl leading-relaxed">
            No vendor pitches. No hype cycles. Just a clear-eyed read on where AI
            creates leverage for executive leaders — and where it doesn&rsquo;t.
          </p>
        </div>
      </section>

      <WaveNavyToCream />

      {/* ── 2. The Thesis ───────────────────────────────────── */}
      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#566B68] mb-6">
            Our Thesis
          </p>
          <div className="space-y-6">
            <p className="font-[family-name:var(--font-raleway)] text-xl lg:text-2xl text-[#001A57] leading-relaxed font-semibold">
              The AI shift isn&rsquo;t about adding tools. It&rsquo;s about redesigning how organizations think, decide, and execute.
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-base text-[#333333] leading-relaxed">
              Most companies are experimenting. Very few are transforming. The gap isn&rsquo;t budget, and it isn&rsquo;t technology — it&rsquo;s leadership. Organizations fail at AI not because they chose the wrong model, but because no one in the room asked the right questions before the contract was signed. Every failed implementation we&rsquo;ve seen had one thing in common: decisions were delegated to people who couldn&rsquo;t afford to say &ldquo;I don&rsquo;t know.&rdquo;
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-base text-[#333333] leading-relaxed">
              The companies that move now — with intention, not panic — will define the next decade. Not because they moved fastest, but because they moved with conviction. Conviction comes from clarity. Clarity comes from asking better questions than your competitors are willing to ask.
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
              {pillars.map((p) => (
                <div
                  key={p.number}
                  className="bg-white border border-[#001A57]/8 rounded-lg p-7 hover-lift reveal-on-scroll"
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
            {/* Connecting line visible on md+ */}
            <div
              className="hidden md:block absolute top-[3.25rem] left-[calc(16.66%+1.5rem)] right-[calc(16.66%+1.5rem)] h-px"
              style={{ background: 'linear-gradient(to right, #4A6FA5, #566B68, #001A57)' }}
              aria-hidden="true"
            />

            {wozPhases.map((phase, i) => (
              <div key={phase.letter} className="relative flex flex-col items-center text-center px-8 pb-10 md:pb-0">
                {/* Phase circle */}
                <div
                  className="relative z-10 w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-sm"
                  style={{ background: phase.color }}
                >
                  <span
                    className="font-[family-name:var(--font-raleway)] font-bold text-4xl text-white"
                  >
                    {phase.letter}
                  </span>
                </div>

                {/* Connector arrow between cards (mobile only) */}
                {i < wozPhases.length - 1 && (
                  <div className="md:hidden text-[#001A57]/25 text-2xl mb-6">↓</div>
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
            ))}
          </div>
        </div>
      </section>

      <DiagonalCreamToNavy />

      {/* ── 5. Pull Quote ───────────────────────────────────── */}
      <section className="bg-[#001A57] py-24 lg:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="font-[family-name:var(--font-raleway)] text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight mb-8 reveal-on-scroll">
            &ldquo;The most dangerous thing a leader can do right now is wait for AI to become clear.
            <span className="text-[#4A6FA5]"> It&rsquo;s already clear — you just need the right lens.</span>&rdquo;
          </div>
          <p className="font-[family-name:var(--font-montserrat)] text-white/50 text-sm tracking-widest uppercase">
            — Matt Wozniak, Founder
          </p>
        </div>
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
                <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-[#4A6FA5] hover:text-[#001A57] transition-colors cursor-pointer">
                  Read more →
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FooterCTABand />
    </>
  );
}
