'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/point-of-view', label: 'Point of View' },
  { href: '/advisory', label: 'Executive Advisory' },
  { href: '/about', label: 'About' },
  { href: '/lets-talk', label: "Let's Talk" },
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
            ? 'bg-[#001A57] shadow-[0_2px_20px_rgba(0,26,87,0.35)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16 lg:h-[72px]">
          <Link
            href="/"
            className="font-[family-name:var(--font-raleway)] font-bold text-xl text-white tracking-tight shrink-0"
          >
            Woz Digital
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
        <div className="fixed inset-0 z-40 bg-[#001A57] flex flex-col pt-20 px-6 md:hidden">
          <ul className="flex flex-col gap-6 mt-6">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="font-[family-name:var(--font-raleway)] text-2xl font-semibold text-white block py-2 border-b border-white/10"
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
      )}
    </>
  );
}
