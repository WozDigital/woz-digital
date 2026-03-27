'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="absolute left-[14px] top-1/2 -translate-y-1/2 pointer-events-none">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="absolute left-[14px] top-1/2 -translate-y-1/2 pointer-events-none">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="absolute left-[14px] top-1/2 -translate-y-1/2 pointer-events-none">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" />
    </svg>
  );
}

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);
  const [submittedName, setSubmittedName] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const name = (formData.get('name') as string || '').trim();
    setSubmittedName(name.split(' ')[0] || name);

    try {
      await new Promise((r) => setTimeout(r, 1200));
      setFormState('success');
    } catch {
      setFormState('error');
      setErrorMsg('Something went wrong. Please try again or email matt@wozdigital.ai directly.');
    }
  };

  const cardMotion = prefersReducedMotion
    ? {}
    : { initial: { y: 30, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.6, delay: 0.3 } };

  if (formState === 'success') {
    return (
      <motion.div
        className="w-full max-w-[480px] mx-auto rounded-3xl p-10 lg:p-12 text-center"
        style={{
          background: 'rgba(250, 251, 243, 0.95)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: '0 16px 64px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.1)',
          border: '1px solid rgba(255,255,255,0.15)',
        }}
        {...cardMotion}
      >
        <div className="w-14 h-14 rounded-full bg-[#566B68]/15 flex items-center justify-center mx-auto mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#566B68" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] mb-3">
          Thanks, {submittedName || 'there'}.
        </h2>
        <p className="font-[family-name:var(--font-montserrat)] text-[#333333] text-lg leading-relaxed mb-6">
          We&rsquo;ll be in touch within one business day.
        </p>
        <p className="font-[family-name:var(--font-montserrat)] text-[#7D7D7D] text-sm leading-relaxed">
          In the meantime, explore our{' '}
          <Link href="/case-studies" className="text-[#4A6FA5] underline hover:text-[#3d5f90] transition-colors">
            case studies
          </Link>{' '}
          or read our{' '}
          <Link href="/point-of-view" className="text-[#4A6FA5] underline hover:text-[#3d5f90] transition-colors">
            point of view
          </Link>
          .
        </p>
      </motion.div>
    );
  }

  const inputBase =
    'w-full h-12 pl-11 pr-4 bg-white border border-[#d1d5db] rounded-full font-[family-name:var(--font-montserrat)] text-[15px] text-[#1a1a1a] placeholder-[#9ca3af] focus:outline-none focus:border-[#4A6FA5] focus:ring-2 focus:ring-[#4A6FA5]/30 transition-all';

  return (
    <motion.div
      className="w-full max-w-[480px] mx-auto rounded-3xl md:rounded-3xl rounded-2xl p-8 lg:p-10 xl:p-12"
      style={{
        background: 'rgba(250, 251, 243, 0.95)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        boxShadow: '0 16px 64px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.1)',
        border: '1px solid rgba(255,255,255,0.15)',
      }}
      {...cardMotion}
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
        role="form"
        aria-label="Contact form"
      >
        <div>
          <label
            htmlFor="name"
            className="block font-[family-name:var(--font-montserrat)] font-medium text-sm text-[#333333] mb-2"
          >
            Full Name
          </label>
          <div className="relative">
            <UserIcon />
            <input
              ref={nameRef}
              id="name"
              name="name"
              type="text"
              required
              placeholder="Enter your full name"
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="block font-[family-name:var(--font-montserrat)] font-medium text-sm text-[#333333] mb-2"
          >
            Email Address
          </label>
          <div className="relative">
            <MailIcon />
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Enter your email address"
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="company"
            className="block font-[family-name:var(--font-montserrat)] font-medium text-sm text-[#333333] mb-2"
          >
            Company
          </label>
          <div className="relative">
            <BuildingIcon />
            <input
              id="company"
              name="company"
              type="text"
              required
              placeholder="Your company name"
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block font-[family-name:var(--font-montserrat)] font-medium text-sm text-[#333333] mb-2"
          >
            What are you exploring?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Tell us briefly what brought you here and what you're looking to accomplish."
            className="w-full px-4 py-3.5 bg-white border border-[#d1d5db] rounded-2xl font-[family-name:var(--font-montserrat)] text-[15px] text-[#1a1a1a] placeholder-[#9ca3af] focus:outline-none focus:border-[#4A6FA5] focus:ring-2 focus:ring-[#4A6FA5]/30 transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={formState === 'submitting'}
          className="w-full h-12 rounded-full font-[family-name:var(--font-montserrat)] font-medium text-[15px] text-white bg-[#4A6FA5] hover:bg-[#3d5f90] transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-1"
        >
          {formState === 'submitting' ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending...
            </>
          ) : (
            <>
              Start the Conversation
              <span aria-hidden="true">&rarr;</span>
            </>
          )}
        </button>

        {formState === 'error' && errorMsg && (
          <p className="font-[family-name:var(--font-montserrat)] text-sm text-red-600 text-center" role="alert">
            {errorMsg}
          </p>
        )}

        <p className="font-[family-name:var(--font-montserrat)] text-[13px] text-[#7D7D7D] text-center mt-1">
          No spam. No pressure. Just a real conversation about what&rsquo;s possible.
        </p>
      </form>
    </motion.div>
  );
}
