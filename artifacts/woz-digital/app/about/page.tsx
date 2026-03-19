import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Woz Digital — who we are, what we believe, and why we founded a firm focused exclusively on executive-level AI strategy.',
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            About
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white mb-6 max-w-2xl leading-tight">
            We founded Woz Digital because executives deserved better.
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl leading-relaxed">
            Not better technology. Better thinking.
          </p>
        </div>
      </section>

      <div
        className="h-40"
        style={{ background: 'linear-gradient(to bottom, rgb(0,26,87) 0%, rgb(11,36,94) 12.5%, rgb(39,61,111) 25%, rgb(79,97,136) 37.5%, rgb(125,138,165) 50%, rgb(171,180,194) 62.5%, rgb(211,216,219) 75%, rgb(239,241,236) 87.5%, rgb(250,251,243) 100%)' }}
      />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-20 lg:mb-28">
            <div>
              <div className="w-full aspect-[4/5] bg-[#001A57]/8 rounded-lg flex items-center justify-center mb-6">
                <span className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm">
                  Portrait — Coming Soon
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl text-[#001A57] mb-6 reveal-on-scroll">
                The Firm
              </h2>
              <div className="flex flex-col gap-5 font-[family-name:var(--font-montserrat)] text-[#333333] text-base leading-relaxed">
                <p className="reveal-on-scroll">
                  Woz Digital was founded on a single observation: the organizations
                  failing at AI weren't failing because they lacked engineers or
                  compute. They were failing because their senior leaders lacked
                  a framework for making decisions in conditions of genuine uncertainty.
                </p>
                <p className="reveal-on-scroll">
                  We exist to close that gap. Every engagement, every framework, every
                  conversation we have is oriented around one question: what does this
                  executive need to know — and believe — to act with conviction?
                </p>
                <p className="reveal-on-scroll">
                  We don&rsquo;t build AI systems. We don&rsquo;t implement software.
                  We work exclusively at the strategic layer, where the leverage is
                  highest and the consequences of confusion are most expensive.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20 lg:mb-24">
            {[
              { value: '200+', label: 'Executive Engagements' },
              { value: '12', label: 'Industries Served' },
              { value: '94%', label: 'Decision Confidence Rate' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-[#001A57]/8 rounded-lg p-8 text-center reveal-on-scroll"
              >
                <div className="font-[family-name:var(--font-raleway)] font-bold text-4xl text-[#001A57] mb-2">
                  {stat.value}
                </div>
                <div className="font-[family-name:var(--font-montserrat)] text-sm text-[#595959]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-raleway)] font-bold text-3xl text-[#001A57] mb-6 reveal-on-scroll">
              What We Are Not
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: 'Not a technology vendor', body: 'We have no software to sell. Our only incentive is your clarity.' },
                { label: 'Not a traditional consultancy', body: 'No junior analyst farms. Senior advisors on every engagement.' },
                { label: 'Not a training program', body: 'We don\'t teach AI literacy. We produce strategic conviction.' },
              ].map((item) => (
                <div key={item.label} className="p-6 bg-white border border-[#001A57]/8 rounded-lg reveal-on-scroll">
                  <p className="font-[family-name:var(--font-raleway)] font-semibold text-[#001A57] text-base mb-2">
                    {item.label}
                  </p>
                  <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link href="/lets-talk" className="btn-primary px-8 py-4 text-base">
                Start a Conversation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
