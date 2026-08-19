'use client';

import { useReducedMotion } from 'framer-motion';
import { motion } from 'framer-motion';
import ContactForm from './ContactForm';
import {
  EMAIL_INFO,
  LOCATION_LINE,
  PHONE_DISPLAY,
  PHONE_TEL,
} from '@/data/site';

const PAGE_BG = '#020d2e';

function SilkBackground({ reducedMotion }: { reducedMotion: boolean }) {
  if (reducedMotion) {
    return (
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(-45deg, #020d2e, #001A57, #1a3a6a, #4A6FA5, #3d5a5a, #020d2e)',
          backgroundSize: '400% 400%',
          backgroundPosition: '0% 50%',
          opacity: 0.35,
        }}
      />
    );
  }

  return (
    <div
      className="absolute inset-0 z-0 silk-background"
      style={{ opacity: 0.35 }}
    />
  );
}



export default function LetsTalkContent() {
  const prefersReducedMotion = useReducedMotion();
  const noAnim = prefersReducedMotion ?? false;

  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{ background: PAGE_BG }}
    >
      <SilkBackground reducedMotion={noAnim} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-28 pb-16 lg:pt-32 lg:pb-20">
        <motion.h1
          className="font-[family-name:var(--font-raleway)] font-bold text-white text-center mb-4"
          style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}
          initial={noAnim ? false : { y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Let&rsquo;s Talk.
        </motion.h1>

        <motion.p
          className="font-[family-name:var(--font-montserrat)] text-white/70 text-base lg:text-lg text-center max-w-[500px] mx-auto mb-10 lg:mb-14 leading-relaxed"
          initial={noAnim ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          This is a real conversation, not a sales pitch. Tell us what you&rsquo;re exploring and we&rsquo;ll find a time to connect.
        </motion.p>

        <motion.div
          className="font-[family-name:var(--font-montserrat)] text-white/70 text-sm text-center mb-10 leading-relaxed"
          initial={noAnim ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>{LOCATION_LINE}</p>
          <p className="mt-2">
            <a href={`tel:${PHONE_TEL}`} className="text-white hover:text-[#4A6FA5] transition-colors">
              {PHONE_DISPLAY}
            </a>
            <span className="text-white/40"> · </span>
            <a href={`mailto:${EMAIL_INFO}`} className="text-white hover:text-[#4A6FA5] transition-colors">
              {EMAIL_INFO}
            </a>
          </p>
        </motion.div>

        <ContactForm />

      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: "Let's Talk \u2014 Woz Digital",
            description: 'Request a strategy conversation with Woz Digital about AI strategy and implementation.',
            url: 'https://wozdigital.com/lets-talk',
            publisher: {
              '@type': 'Organization',
              name: 'Woz Digital',
              url: 'https://wozdigital.com',
            },
          }),
        }}
      />
    </div>
  );
}
