export default function LetsTalk() {
  return (
    <>
      <section
        className="relative flex items-end pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001A57 0%, #0a2168 100%)' }}
      >
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #4A6FA5 0%, transparent 60%)'
        }} />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-40">
          <p
            className="reveal-on-scroll text-[#4A6FA5] text-xs font-medium uppercase tracking-[0.2em] mb-4"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Get in Touch
          </p>
          <h1
            className="reveal-on-scroll font-raleway font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight max-w-2xl"
            style={{ fontFamily: 'var(--font-raleway)', transitionDelay: '100ms' }}
          >
            Let's Talk
          </h1>
          <p
            className="reveal-on-scroll text-white/60 text-lg mt-6 max-w-md"
            style={{ fontFamily: 'var(--font-montserrat)', transitionDelay: '200ms' }}
          >
            This is a real conversation, not a sales pitch.
          </p>
        </div>
      </section>

      <div className="h-24 pointer-events-none" style={{
        background: 'linear-gradient(180deg, #001A57 0%, #FAFBF3 100%)'
      }} />

      <section className="bg-[#FAFBF3] py-20 lg:py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="reveal-on-scroll font-raleway font-bold text-3xl text-[#001A57] mb-4"
              style={{ fontFamily: 'var(--font-raleway)' }}
            >
              Request a Strategy Call
            </h2>
            <p
              className="reveal-on-scroll text-[#333333] text-base"
              style={{ fontFamily: 'var(--font-montserrat)', transitionDelay: '80ms' }}
            >
              Placeholder — contact form and scheduling integration coming in next step.
            </p>
          </div>

          <div className="reveal-on-scroll bg-white border border-[#001A57]/10 rounded-2xl p-10 shadow-sm" style={{ transitionDelay: '160ms' }}>
            <div className="space-y-6">
              {[
                { label: 'Full Name', placeholder: 'Your name' },
                { label: 'Email', placeholder: 'your@email.com' },
                { label: 'Company / Title', placeholder: 'Where you work' },
              ].map((field) => (
                <div key={field.label}>
                  <label
                    className="block text-[#001A57] text-sm font-medium mb-2"
                    style={{ fontFamily: 'var(--font-montserrat)' }}
                  >
                    {field.label}
                  </label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 border border-[#001A57]/15 rounded-lg text-sm bg-[#FAFBF3] focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/30 focus:border-[#4A6FA5] transition-all duration-200"
                    style={{ fontFamily: 'var(--font-montserrat)' }}
                  />
                </div>
              ))}
              <div>
                <label
                  className="block text-[#001A57] text-sm font-medium mb-2"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  What's on your mind?
                </label>
                <textarea
                  placeholder="Briefly describe the challenge or question you're facing..."
                  rows={4}
                  className="w-full px-4 py-3 border border-[#001A57]/15 rounded-lg text-sm bg-[#FAFBF3] focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/30 focus:border-[#4A6FA5] transition-all duration-200 resize-none"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                />
              </div>
              <button className="btn-primary w-full justify-center py-4 text-sm hover-lift">
                Request a Strategy Call
              </button>
              <p
                className="text-center text-[#7D7D7D] text-xs"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                We respond within one business day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
