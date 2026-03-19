import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Point of View',
  description:
    'Woz Digital\'s perspective on AI strategy, executive decision-making, and the forces reshaping industries.',
};

const articles = [
  {
    tag: 'Strategy',
    date: 'March 2026',
    title: 'Why Your AI Roadmap Is a Fiction',
    excerpt:
      'Most AI roadmaps are written to manage optics, not to drive decisions. Here\'s what a real strategic orientation looks like.',
  },
  {
    tag: 'Leadership',
    date: 'February 2026',
    title: 'The Executive\'s Dilemma: Conviction Without Certainty',
    excerpt:
      'The organizations moving fastest on AI aren\'t the ones with more data. They\'re the ones whose leaders learned to act on incomplete information.',
  },
  {
    tag: 'Markets',
    date: 'February 2026',
    title: 'Eighteen Months: The Closing Window for AI Advantage',
    excerpt:
      'Competitive moats are forming right now, in real time. The executives who act with conviction in the next 18 months will define their industries.',
  },
  {
    tag: 'Strategy',
    date: 'January 2026',
    title: 'What "AI-Ready" Actually Means for a Senior Leadership Team',
    excerpt:
      'It isn\'t about prompt engineering skills or data infrastructure. It\'s about the quality of questions your leadership team is asking.',
  },
  {
    tag: 'Culture',
    date: 'January 2026',
    title: 'The Talent Trap: Why Hiring AI Engineers Won\'t Save You',
    excerpt:
      'The limiting factor in most enterprise AI initiatives isn\'t technical talent. It\'s executive clarity about what problem is actually being solved.',
  },
  {
    tag: 'Advisory',
    date: 'December 2025',
    title: 'Board-Level AI: Making the Case Without the Jargon',
    excerpt:
      'How to present AI strategy to a board that\'s simultaneously skeptical and afraid of being left behind.',
  },
];

export default function PointOfViewPage() {
  return (
    <>
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            Point of View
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

      <div
        className="h-40"
        style={{ background: 'linear-gradient(to bottom, rgb(0,26,87) 0%, rgb(11,36,94) 12.5%, rgb(39,61,111) 25%, rgb(79,97,136) 37.5%, rgb(125,138,165) 50%, rgb(171,180,194) 62.5%, rgb(211,216,219) 75%, rgb(239,241,236) 87.5%, rgb(250,251,243) 100%)' }}
      />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <h2 className="font-[family-name:var(--font-raleway)] font-bold text-xl text-[#001A57] mb-3 leading-snug">
                  {article.title}
                </h2>
                <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed flex-1 mb-6">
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
    </>
  );
}
