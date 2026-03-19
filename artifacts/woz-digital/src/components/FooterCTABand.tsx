import { Link } from 'wouter';

export default function FooterCTABand() {
  return (
    <section className="bg-[#001A57] py-20 lg:py-28 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="font-raleway font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-raleway)' }}
        >
          The window for competitive advantage is closing.
        </h2>
        <p
          className="text-white/60 text-base mb-10 max-w-xl mx-auto"
          style={{ fontFamily: 'var(--font-montserrat)' }}
        >
          This is a real conversation, not a sales pitch.
        </p>
        <Link href="/lets-talk">
          <button className="btn-primary text-base px-8 py-4 hover-lift">
            Request a Strategy Call
          </button>
        </Link>
      </div>
    </section>
  );
}
