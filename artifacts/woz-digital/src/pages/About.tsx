export default function About() {
  return (
    <>
      <section
        className="relative flex items-end pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001A57 0%, #0a2168 100%)' }}
      >
        <div className="absolute inset-0 opacity-8" style={{
          backgroundImage: 'radial-gradient(circle at 80% 30%, #4A6FA5 0%, transparent 50%)'
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-40">
          <p
            className="reveal-on-scroll text-[#4A6FA5] text-xs font-medium uppercase tracking-[0.2em] mb-4"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            The Firm
          </p>
          <h1
            className="reveal-on-scroll font-raleway font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight"
            style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '100ms' }}
          >
            About Woz Digital
          </h1>
        </div>
      </section>

      <div className="h-24 pointer-events-none" style={{
        background: 'linear-gradient(180deg, #001A57 0%, #FAFBF3 100%)'
      }} />

      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2
                className="reveal-on-scroll font-raleway font-bold text-3xl md:text-4xl text-[#001A57] mb-8 leading-tight"
                style={{ fontFamily: 'var(--font-raleway)' }}
              >
                Placeholder headline about the firm and its founding perspective.
              </h2>
              <div className="space-y-5">
                {[0, 1, 2].map((i) => (
                  <p
                    key={i}
                    className="reveal-on-scroll text-[#333333] text-base leading-relaxed"
                    style={{ fontFamily: 'var(--font-montserrat)', transitionDelay: `${i * 100}ms` }}
                  >
                    Placeholder paragraph {i + 1}. Real biographical and firm background content will appear here once the copy is provided in the next step. The layout accommodates up to three paragraphs here with proper rhythm.
                  </p>
                ))}
              </div>
            </div>

            <div className="reveal-on-scroll" style={{ transitionDelay: '150ms' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-[#001A57]/8 to-[#4A6FA5]/12 rounded-xl border border-[#001A57]/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-[#4A6FA5]/15 border border-[#4A6FA5]/20 mx-auto mb-4" />
                  <p className="text-[#7D7D7D] text-sm" style={{ fontFamily: 'var(--font-montserrat)' }}>
                    Portrait placeholder
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-24 pointer-events-none" style={{
        background: 'linear-gradient(180deg, #FAFBF3 0%, #001A57 100%)'
      }} />

      <section className="bg-[#001A57] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <h2
            className="reveal-on-scroll font-raleway font-bold text-2xl md:text-3xl text-white text-center mb-12"
            style={{ fontFamily: 'var(--font-raleway)' }}
          >
            Placeholder — credentials, past clients, or affiliations.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="reveal-on-scroll text-center"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-4xl font-bold font-raleway text-white mb-2" style={{ fontFamily: 'var(--font-raleway)' }}>
                  —
                </div>
                <p className="text-white/50 text-xs" style={{ fontFamily: 'var(--font-montserrat)' }}>
                  Stat placeholder {i + 1}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
