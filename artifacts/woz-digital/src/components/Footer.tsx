import Link from 'next/link';
import Image from 'next/image';
import {
  EMAIL_INFO,
  LINKEDIN_COMPANY,
  LOCATION_LINE,
  PHONE_DISPLAY,
  PHONE_TEL,
} from '@/data/site';

export default function Footer() {
  return (
    <footer className="relative text-white">

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo-white.png"
                alt="Woz Digital"
                width={160}
                height={64}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="font-[family-name:var(--font-montserrat)] text-white/80 text-sm leading-relaxed max-w-[220px]">
              Your AI strategy partner from clarity to execution.
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-white/70 text-sm leading-relaxed mt-4">
              {LOCATION_LINE}
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-sm mt-2">
              <a
                href={`tel:${PHONE_TEL}`}
                className="text-white/80 hover:text-white transition-colors duration-200"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-sm mt-1">
              <a
                href={`mailto:${EMAIL_INFO}`}
                className="text-white/80 hover:text-white transition-colors duration-200"
              >
                {EMAIL_INFO}
              </a>
            </p>
          </div>

          <div>
            <div className="font-[family-name:var(--font-raleway)] font-semibold text-xs uppercase tracking-widest text-white/50 mb-5">
              Navigation
            </div>
            <nav className="flex flex-col gap-3">
              {[
                { label: 'What We Believe', href: '/point-of-view' },
                { label: 'How We Help', href: '/how-we-help' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-[family-name:var(--font-montserrat)] text-sm text-white/80 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <div className="font-[family-name:var(--font-raleway)] font-semibold text-xs uppercase tracking-widest text-white/50 mb-5">
              Legal
            </div>
            <nav className="flex flex-col gap-3 mb-8">
              <Link
                href="/privacy"
                className="font-[family-name:var(--font-montserrat)] text-sm text-white/80 hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="font-[family-name:var(--font-montserrat)] text-sm text-white/80 hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </nav>

            <div className="flex items-center gap-4 mb-6">
              <a
                href={LINKEDIN_COMPANY}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:text-white hover:border-white/60 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
            </div>

            <p className="font-[family-name:var(--font-montserrat)] text-xs text-white/55">
              © 2026 Woz Digital. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
