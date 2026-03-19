import { Link } from 'wouter';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1800&q=80&fm=jpg&fit=crop';

function SectionDivider({ fromNavy }: { fromNavy: boolean }) {
  if (fromNavy) {
    return (
      <div className="h-32 pointer-events-none" style={{
        background: 'linear-gradient(180deg, #001A57 0%, #FAFBF3 100%)'
      }} />
    );
  }
  return (
    <div className="h-32 pointer-events-none" style={{
      background: 'linear-gradient(180deg, #FAFBF3 0%, #001A57 100%)'
    }} />
  );
}

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Forest path disappearing into mist"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(105deg, rgba(0,26,87,0.88) 0%, rgba(0,26,87,0.82) 45%, rgba(0,26,87,0.60) 68%, rgba(0,26,87,0.35) 100%)'
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-32 pb-24">
          <div className="max-w-2xl">
            <p
              className="reveal-on-scroll text-[#4A6FA5] text-xs font-medium uppercase tracking-[0.2em] mb-6"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              AI Strategy & Executive Advisory
            </p>
            <h1
              className="reveal-on-scroll font-raleway font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-8"
              style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '100ms' }}
            >
              Clarity where others offer noise.
            </h1>
            <p
              className="reveal-on-scroll text-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-xl"
              style={{ fontFamily: 'var(--font-montserrat)', transitionDelay: '200ms' }}
            >
              Placeholder — real content coming next. This is the subheadline area for the homepage hero, with generous whitespace and restrained type treatment.
            </p>
            <div className="reveal-on-scroll flex flex-col sm:flex-row gap-4" style={{ transitionDelay: '300ms' }}>
              <Link href="/lets-talk">
                <button className="btn-primary text-sm px-7 py-3.5 hover-lift">
                  Request a Strategy Call
                </button>
              </Link>
              <Link href="/point-of-view">
                <button className="btn-outline-white text-sm px-7 py-3.5">
                  Read Our Point of View
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none" style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(0,26,87,0.6) 60%, #001A57 100%)'
        }} />
      </section>

      <section className="bg-[#001A57] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p
              className="reveal-on-scroll text-[#4A6FA5] text-xs font-medium uppercase tracking-[0.2em] mb-4"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              Our Perspective
            </p>
            <h2
              className="reveal-on-scroll font-raleway font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-8"
              style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '80ms' }}
            >
              Placeholder section headline. Real copy arrives in the next step.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="reveal-on-scroll border border-white/10 rounded-lg p-8 bg-white/4 hover:bg-white/7 transition-colors duration-300"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-full bg-[#4A6FA5]/20 border border-[#4A6FA5]/30 mb-6" />
                <h3
                  className="font-raleway font-semibold text-xl text-white mb-3"
                  style={{ fontFamily: 'var(--font-raleway)' }}
                >
                  Placeholder Heading {i + 1}
                </h3>
                <p
                  className="text-white/55 text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  Content placeholder. The design system and layout are established — real copy will replace this text in the next phase.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider fromNavy={true} />

      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p
                className="reveal-on-scroll text-[#566B68] text-xs font-medium uppercase tracking-[0.2em] mb-4"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                Approach
              </p>
              <h2
                className="reveal-on-scroll font-raleway font-bold text-3xl md:text-4xl text-[#001A57] leading-tight mb-6"
                style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '80ms' }}
              >
                Placeholder section — real content next step.
              </h2>
              <p
                className="reveal-on-scroll text-[#333333] text-base leading-relaxed mb-8"
                style={{ fontFamily: 'var(--font-montserrat)', transitionDelay: '160ms' }}
              >
                This cream section alternates with the navy sections to create the premium rhythm specified in the design brief. Generous whitespace, clear hierarchy, and restrained typography.
              </p>
              <Link href="/advisory">
                <button className="reveal-on-scroll btn-primary text-sm" style={{ transitionDelay: '240ms' }}>
                  See How We Work
                </button>
              </Link>
            </div>
            <div className="reveal-on-scroll" style={{ transitionDelay: '120ms' }}>
              <div className="aspect-[4/3] bg-gradient-to-br from-[#001A57]/8 to-[#4A6FA5]/12 rounded-xl border border-[#001A57]/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-[#4A6FA5]/15 border border-[#4A6FA5]/20 mx-auto mb-4" />
                  <p className="text-[#7D7D7D] text-sm" style={{ fontFamily: 'var(--font-montserrat)' }}>
                    Image / visual placeholder
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider fromNavy={false} />

      <section className="bg-[#001A57] py-20 lg:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p
            className="reveal-on-scroll text-[#4A6FA5] text-xs font-medium uppercase tracking-[0.2em] mb-4 text-center"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Social Proof
          </p>
          <h2
            className="reveal-on-scroll font-raleway font-bold text-2xl md:text-3xl text-white text-center mb-16 max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '80ms' }}
          >
            Placeholder — real testimonials or logos in next phase.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="reveal-on-scroll border border-white/10 rounded-xl p-8 bg-white/3"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <p
                  className="text-white/70 text-base leading-relaxed mb-6 italic"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  "Placeholder testimonial text. Real client quote will appear here in the next content step."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#4A6FA5]/25 border border-[#4A6FA5]/30" />
                  <div>
                    <div className="text-white text-sm font-medium" style={{ fontFamily: 'var(--font-raleway)' }}>
                      Client Name
                    </div>
                    <div className="text-white/45 text-xs" style={{ fontFamily: 'var(--font-montserrat)' }}>
                      Title, Company
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
