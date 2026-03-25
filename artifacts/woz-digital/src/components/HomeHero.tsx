'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [heroHeight, setHeroHeight] = useState(800);

  useEffect(() => {
    if (sectionRef.current) {
      setHeroHeight(sectionRef.current.offsetHeight);
    }

    let ticking = false;
    let rafId = 0;

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
      }
    };

    const ro = new ResizeObserver(() => {
      if (sectionRef.current) {
        setHeroHeight(sectionRef.current.offsetHeight);
      }
    });
    if (sectionRef.current) ro.observe(sectionRef.current);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const scrollProgress = Math.min(scrollY / (heroHeight * 0.6), 1);
  const textOpacity = Math.max(1 - scrollProgress * 1.5, 0);
  const parallaxY = scrollY * 0.15;

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden"
    >
      <div
        className="absolute left-0 right-0 top-0 z-0"
        style={{
          height: '130%',
          transform: `translateY(${parallaxY}px)`,
          willChange: 'transform',
        }}
      >
        <Image
          src="/hero-forest.jpg"
          alt="Autumn forest canopy with golden light"
          fill
          priority
          quality={85}
          className="object-cover object-center animate-ken-burns"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(0,26,87,0.96) 0%, rgba(0,26,87,0.88) 45%, rgba(0,26,87,0.72) 75%, rgba(0,26,87,0.55) 100%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,26,87,0) 0%, rgba(0,26,87,0.55) 50%, rgba(0,26,87,0.90) 100%)',
          }}
        />
      </div>

      <div
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-32 lg:pt-36 lg:pb-48 w-full"
        style={{ opacity: textOpacity }}
      >
        <div className="max-w-2xl">
          <p
            className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-6 hero-fade-in"
            style={{ animationDelay: '0.1s' }}
          >
            AI Strategy &middot; Executive Clarity
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-8 leading-[1.07]">
            <span
              className="text-white block hero-fade-in"
              style={{ animationDelay: '0.3s' }}
            >
              Cut through the noise.
            </span>
            <span
              className="text-[#4A6FA5] block hero-fade-in"
              style={{ animationDelay: '0.5s' }}
            >
              Act with conviction.
            </span>
          </h1>
          <p
            className="font-[family-name:var(--font-montserrat)] text-base lg:text-lg text-white/75 leading-relaxed mb-10 max-w-xl hero-fade-in"
            style={{ animationDelay: '0.9s' }}
          >
            Woz Digital equips senior executives with the clarity they need to
            act on AI, not react to it. Before the noise makes the decision for
            them.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 hero-fade-in"
            style={{ animationDelay: '1.1s' }}
          >
            <Link
              href="/lets-talk"
              className="btn-primary px-8 py-4 text-base"
            >
              Request a Strategy Call
            </Link>
            <Link
              href="/point-of-view"
              className="btn-outline-white px-8 py-4 text-base"
            >
              Read Our Point of View
            </Link>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-scroll-pulse"
        style={{ opacity: textOpacity }}
      >
        <svg
          width="20"
          height="28"
          viewBox="0 0 20 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M10 2v20M4 16l6 6 6-6"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.5"
          />
        </svg>
      </div>
    </section>
  );
}
