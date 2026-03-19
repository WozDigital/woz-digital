import { Link } from 'wouter';

const networkSvg = `
<svg width="100%" height="100%" viewBox="0 0 900 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
  <g stroke="white" stroke-opacity="0.12" fill="none">
    <circle cx="80" cy="60" r="2.5" fill="white" fill-opacity="0.14" stroke="none"/>
    <circle cx="220" cy="140" r="2" fill="white" fill-opacity="0.12" stroke="none"/>
    <circle cx="380" cy="50" r="2.5" fill="white" fill-opacity="0.14" stroke="none"/>
    <circle cx="500" cy="180" r="2" fill="white" fill-opacity="0.12" stroke="none"/>
    <circle cx="650" cy="80" r="3" fill="white" fill-opacity="0.15" stroke="none"/>
    <circle cx="780" cy="160" r="2" fill="white" fill-opacity="0.12" stroke="none"/>
    <circle cx="860" cy="40" r="2.5" fill="white" fill-opacity="0.13" stroke="none"/>
    <circle cx="140" cy="230" r="2" fill="white" fill-opacity="0.12" stroke="none"/>
    <circle cx="320" cy="260" r="2.5" fill="white" fill-opacity="0.13" stroke="none"/>
    <circle cx="560" cy="240" r="2" fill="white" fill-opacity="0.12" stroke="none"/>
    <circle cx="720" cy="270" r="2.5" fill="white" fill-opacity="0.13" stroke="none"/>
    <circle cx="450" cy="120" r="2" fill="white" fill-opacity="0.11" stroke="none"/>
    <line x1="80" y1="60" x2="220" y2="140" stroke-width="0.7"/>
    <line x1="220" y1="140" x2="380" y2="50" stroke-width="0.7"/>
    <line x1="380" y1="50" x2="500" y2="180" stroke-width="0.7"/>
    <line x1="500" y1="180" x2="650" y2="80" stroke-width="0.7"/>
    <line x1="650" y1="80" x2="780" y2="160" stroke-width="0.7"/>
    <line x1="780" y1="160" x2="860" y2="40" stroke-width="0.7"/>
    <line x1="80" y1="60" x2="140" y2="230" stroke-width="0.7"/>
    <line x1="220" y1="140" x2="140" y2="230" stroke-width="0.7"/>
    <line x1="220" y1="140" x2="320" y2="260" stroke-width="0.7"/>
    <line x1="380" y1="50" x2="320" y2="260" stroke-width="0.7"/>
    <line x1="500" y1="180" x2="560" y2="240" stroke-width="0.7"/>
    <line x1="650" y1="80" x2="560" y2="240" stroke-width="0.7"/>
    <line x1="780" y1="160" x2="720" y2="270" stroke-width="0.7"/>
    <line x1="650" y1="80" x2="720" y2="270" stroke-width="0.7"/>
    <line x1="220" y1="140" x2="450" y2="120" stroke-width="0.5"/>
    <line x1="450" y1="120" x2="500" y2="180" stroke-width="0.5"/>
    <line x1="380" y1="50" x2="450" y2="120" stroke-width="0.5"/>
  </g>
</svg>
`;

export default function Footer() {
  return (
    <footer className="relative bg-[#001A57] text-white overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        dangerouslySetInnerHTML={{ __html: networkSvg }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          <div>
            <div
              className="font-raleway font-bold text-xl text-white mb-3"
              style={{ fontFamily: 'var(--font-raleway)' }}
            >
              Woz Digital
            </div>
            <p
              className="text-[#7D7D7D] text-sm leading-relaxed max-w-[220px]"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              Helping executives cut through AI noise and take decisive action.
            </p>
          </div>

          <div>
            <div
              className="font-raleway font-semibold text-xs uppercase tracking-widest text-white/40 mb-5"
              style={{ fontFamily: 'var(--font-raleway)' }}
            >
              Navigation
            </div>
            <nav className="flex flex-col gap-3">
              {[
                { label: 'Point of View', href: '/point-of-view' },
                { label: 'Executive Advisory', href: '/advisory' },
                { label: 'About', href: '/about' },
                { label: "Let's Talk", href: '/lets-talk' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <div
              className="font-raleway font-semibold text-xs uppercase tracking-widest text-white/40 mb-5"
              style={{ fontFamily: 'var(--font-raleway)' }}
            >
              Legal
            </div>
            <nav className="flex flex-col gap-3 mb-8">
              <Link
                href="/privacy"
                className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                Terms of Service
              </Link>
            </nav>

            <div className="flex items-center gap-4 mb-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all duration-200"
                aria-label="X (Twitter)"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>

            <p
              className="text-xs text-white/35"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              © 2026 Woz Digital. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
