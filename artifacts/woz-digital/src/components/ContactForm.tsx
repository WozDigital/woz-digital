'use client';

import { useState } from 'react';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    await new Promise((r) => setTimeout(r, 1200));
    setFormState('success');
  };

  if (formState === 'success') {
    return (
      <div className="bg-white border border-[#001A57]/8 rounded-xl p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-[#566B68]/15 flex items-center justify-center mx-auto mb-5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#566B68" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] mb-3">
          Thank you.
        </h2>
        <p className="font-[family-name:var(--font-montserrat)] text-[#333333] text-sm leading-relaxed">
          We&rsquo;ll be in touch within one business day to schedule your strategy call.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#001A57]/8 rounded-xl p-8 lg:p-10">
      <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] mb-2">
        Request a Strategy Call
      </h2>
      <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#595959] mb-8">
        We respond within one business day.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label
            htmlFor="name"
            className="block font-[family-name:var(--font-montserrat)] text-xs font-medium text-[#001A57] uppercase tracking-wider mb-2"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full px-4 py-3 bg-[#FAFBF3] border border-[#001A57]/15 rounded-md font-[family-name:var(--font-montserrat)] text-sm text-[#333333] placeholder-[#7D7D7D]/60 focus:outline-none focus:border-[#4A6FA5] focus:ring-1 focus:ring-[#4A6FA5]/30 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block font-[family-name:var(--font-montserrat)] text-xs font-medium text-[#001A57] uppercase tracking-wider mb-2"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@email.com"
            className="w-full px-4 py-3 bg-[#FAFBF3] border border-[#001A57]/15 rounded-md font-[family-name:var(--font-montserrat)] text-sm text-[#333333] placeholder-[#7D7D7D]/60 focus:outline-none focus:border-[#4A6FA5] focus:ring-1 focus:ring-[#4A6FA5]/30 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block font-[family-name:var(--font-montserrat)] text-xs font-medium text-[#001A57] uppercase tracking-wider mb-2"
          >
            Company / Title
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Where you work"
            className="w-full px-4 py-3 bg-[#FAFBF3] border border-[#001A57]/15 rounded-md font-[family-name:var(--font-montserrat)] text-sm text-[#333333] placeholder-[#7D7D7D]/60 focus:outline-none focus:border-[#4A6FA5] focus:ring-1 focus:ring-[#4A6FA5]/30 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block font-[family-name:var(--font-montserrat)] text-xs font-medium text-[#001A57] uppercase tracking-wider mb-2"
          >
            What&rsquo;s on your mind?
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Briefly describe the challenge or question you're facing..."
            className="w-full px-4 py-3 bg-[#FAFBF3] border border-[#001A57]/15 rounded-md font-[family-name:var(--font-montserrat)] text-sm text-[#333333] placeholder-[#7D7D7D]/60 focus:outline-none focus:border-[#4A6FA5] focus:ring-1 focus:ring-[#4A6FA5]/30 transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={formState === 'submitting'}
          className="btn-primary w-full py-4 text-base mt-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          {formState === 'submitting' ? 'Sending...' : 'Request a Strategy Call'}
        </button>

        <p className="font-[family-name:var(--font-montserrat)] text-xs text-[#595959] text-center">
          We respond within one business day.
        </p>
      </form>
    </div>
  );
}
