export default function PointOfView() {
  return (
    <>
      <section
        className="relative flex items-end pb-20 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #001A57 0%, #0a2168 100%)'
        }}
      >
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 70% 50%, #4A6FA5 0%, transparent 60%)'
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-40">
          <p
            className="reveal-on-scroll text-[#4A6FA5] text-xs font-medium uppercase tracking-[0.2em] mb-4"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Thinking & Writing
          </p>
          <h1
            className="reveal-on-scroll font-raleway font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight max-w-3xl"
            style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '100ms' }}
          >
            Point of View
          </h1>
          <p
            className="reveal-on-scroll text-white/60 text-lg mt-6 max-w-xl"
            style={{ fontFamily: 'var(--font-montserrat)', transitionDelay: '200ms' }}
          >
            Placeholder — real content and articles will be added in the next step.
          </p>
        </div>
      </section>

      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <article
                key={i}
                className="reveal-on-scroll group border border-[#001A57]/8 rounded-xl overflow-hidden bg-white hover:shadow-lg hover:shadow-[#001A57]/8 transition-all duration-300 cursor-pointer"
                style={{ transitionDelay: `${(i % 3) * 100}ms` }}
              >
                <div className="aspect-video bg-gradient-to-br from-[#001A57]/8 to-[#4A6FA5]/12 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#4A6FA5]/15 border border-[#4A6FA5]/20" />
                </div>
                <div className="p-6">
                  <span className="text-[#566B68] text-xs font-medium uppercase tracking-wider" style={{ fontFamily: 'var(--font-montserrat)' }}>
                    Category Placeholder
                  </span>
                  <h3
                    className="font-raleway font-semibold text-xl text-[#001A57] mt-2 mb-3 group-hover:text-[#4A6FA5] transition-colors duration-200"
                    style={{ fontFamily: 'var(--font-raleway)' }}
                  >
                    Article Title Placeholder {i + 1}
                  </h3>
                  <p
                    className="text-[#333333] text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-montserrat)' }}
                  >
                    Article excerpt placeholder. Real content and thinking will live here in the next step.
                  </p>
                  <div className="mt-4 text-[#4A6FA5] text-xs font-medium" style={{ fontFamily: 'var(--font-montserrat)' }}>
                    March 2026 · 5 min read
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
