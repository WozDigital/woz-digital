export default function Advisory() {
  return (
    <>
      <section
        className="relative flex items-end pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001A57 0%, #0a2168 100%)' }}
      >
        <div className="absolute inset-0 opacity-8" style={{
          backgroundImage: 'radial-gradient(circle at 30% 60%, #4A6FA5 0%, transparent 55%)'
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-40">
          <p
            className="reveal-on-scroll text-[#4A6FA5] text-xs font-medium uppercase tracking-[0.2em] mb-4"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            For Senior Leaders
          </p>
          <h1
            className="reveal-on-scroll font-raleway font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight max-w-3xl"
            style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '100ms' }}
          >
            Executive Advisory
          </h1>
          <p
            className="reveal-on-scroll text-white/60 text-lg mt-6 max-w-xl"
            style={{ fontFamily: 'var(--font-montserrat)', transitionDelay: '200ms' }}
          >
            Placeholder — real service details coming next step.
          </p>
        </div>
      </section>

      <div className="h-24 pointer-events-none" style={{
        background: 'linear-gradient(180deg, #001A57 0%, #FAFBF3 100%)'
      }} />

      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p
              className="reveal-on-scroll text-[#566B68] text-xs font-medium uppercase tracking-[0.2em] mb-4"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              What We Do
            </p>
            <h2
              className="reveal-on-scroll font-raleway font-bold text-3xl md:text-4xl text-[#001A57] mb-6"
              style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '80ms' }}
            >
              Placeholder headline — real service description coming.
            </h2>
            <p
              className="reveal-on-scroll text-[#333333] text-base leading-relaxed"
              style={{ fontFamily: 'var(--font-montserrat)', transitionDelay: '160ms' }}
            >
              Service description placeholder. Real content about the executive advisory offering will appear here in the next content step.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="reveal-on-scroll border border-[#001A57]/10 rounded-xl p-8 bg-white hover:border-[#4A6FA5]/30 hover:shadow-md transition-all duration-300"
                style={{ transitionDelay: `${(i % 2) * 120}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-[#4A6FA5]/12 border border-[#4A6FA5]/20 mb-6 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-[#4A6FA5]/40" />
                </div>
                <h3
                  className="font-raleway font-semibold text-xl text-[#001A57] mb-3"
                  style={{ fontFamily: 'var(--font-raleway)' }}
                >
                  Service Pillar {i + 1}
                </h3>
                <p
                  className="text-[#333333] text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  Placeholder description of this advisory service component. Real content replaces this text.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
