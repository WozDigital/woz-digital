'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/point-of-view', label: 'What We Believe' },
  { href: '/advisory', label: 'How We Help' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? `${pathname === '/case-studies' || pathname === '/lets-talk' ? 'bg-[#020d2e]' : 'bg-[#001A57]'} shadow-[0_2px_20px_rgba(0,26,87,0.35)]`
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-[72px]">
          <Link href="/" className="shrink-0 flex items-center">
            <Image
              src="/logo-white.png"
              alt="Woz Digital"
              width={150}
              height={60}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`nav-link ${pathname === href ? '!text-white [&::after]:w-full' : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Link href="/lets-talk" className="btn-primary text-sm">
              Request a Strategy Call
            </Link>
          </div>

          <button
            className="md:hidden flex items-center justify-center w-10 h-10 text-white"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="mobile-drawer-enter fixed top-0 right-0 bottom-0 z-50 w-[85vw] max-w-sm bg-[#001A57] flex flex-col pt-6 px-6 pb-10 md:hidden shadow-2xl">
            <div className="flex items-center justify-between mb-10">
              <Image
                src="/logo-white.png"
                alt="Woz Digital"
                width={130}
                height={52}
                className="h-11 w-auto object-contain"
              />
              <button
                className="flex items-center justify-center w-9 h-9 text-white rounded-full border border-white/20 hover:border-white/50 transition-colors"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <ul className="flex flex-col gap-1">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-[family-name:var(--font-raleway)] text-xl font-semibold text-white block py-3 border-b border-white/10 hover:text-[#4A6FA5] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/lets-talk" className="btn-primary w-full justify-center">
                Request a Strategy Call
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
