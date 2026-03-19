'use client';
import { useState, useEffect } from 'react';
import { Link, useRoute } from 'wouter';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Point of View', href: '/point-of-view' },
  { label: 'Executive Advisory', href: '/advisory' },
  { label: 'About', href: '/about' },
  { label: 'Let\'s Talk', href: '/lets-talk' },
];

function NavLink({ href, label, dark, onClick }: { href: string; label: string; dark?: boolean; onClick?: () => void }) {
  const [active] = useRoute(href === '/' ? '/' : href + '/:rest*');
  const isExact = href === '/';
  const [exactActive] = useRoute('/');

  const isActive = isExact ? exactActive : active;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`nav-link ${dark ? 'nav-link-dark' : ''} ${isActive ? 'after:!w-full !text-white' : ''}`}
    >
      {label}
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const solidBg = scrolled || menuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          solidBg
            ? 'bg-[#001A57] shadow-[0_2px_24px_rgba(0,0,0,0.18)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-[72px]">
            <Link href="/" className="flex-shrink-0">
              <span
                className="font-raleway font-bold text-xl tracking-tight text-white transition-opacity duration-200 hover:opacity-80"
                style={{ fontFamily: 'var(--font-raleway)' }}
              >
                Woz Digital
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>

            <div className="hidden lg:block">
              <Link href="/lets-talk">
                <button className="btn-primary text-sm">
                  Request a Strategy Call
                </button>
              </Link>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white p-2 rounded-md transition-colors hover:bg-white/10"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-[300px] bg-[#001A57] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="h-[72px] flex items-center justify-between px-6">
            <span
              className="font-raleway font-bold text-lg text-white"
              style={{ fontFamily: 'var(--font-raleway)' }}
            >
              Woz Digital
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-white p-2 rounded-md hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>

          <div className="w-full h-px bg-white/10" />

          <nav className="flex-1 flex flex-col px-6 pt-8 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-montserrat font-medium text-base text-white/80 hover:text-white py-3 border-b border-white/8 transition-colors"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="px-6 pb-10">
            <Link href="/lets-talk" onClick={() => setMenuOpen(false)}>
              <button className="btn-primary w-full justify-center">
                Request a Strategy Call
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
