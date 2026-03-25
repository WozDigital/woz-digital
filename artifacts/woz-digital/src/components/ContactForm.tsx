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
      <div className="bg-white border border-[#001A57]/8 rounded-xl p-10 text-center shadow-sm">
        <div className="w-14 h-14 rounded-full bg-[#566B68]/15 flex items-center justify-center mx-auto mb-5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#566B68" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] mb-3">
          Thank you.
        </h2>
        <p className="font-[family-name:var(--font-montserrat)] text-[#333333] text-sm leading-relaxed">
          We&rsquo;ll be in touch soon to schedule your strategy call.
        </p>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-3 bg-[#FAFBF3] border border-[#001A57]/15 rounded-md font-[family-name:var(--font-montserrat)] text-sm text-[#333333] placeholder-[#7D7D7D]/60 focus:outline-none focus:border-[#4A6FA5] focus:ring-1 focus:ring-[#4A6FA5]/30 transition-colors';

  return (
    <div className="bg-white border border-[#001A57]/8 rounded-xl p-8 lg:p-10 shadow-sm">
      <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] mb-8">
        Request a Strategy Call
      </h2>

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
            className={inputClass}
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
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block font-[family-name:var(--font-montserrat)] text-xs font-medium text-[#001A57] uppercase tracking-wider mb-2"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Your company"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="title"
            className="block font-[family-name:var(--font-montserrat)] text-xs font-medium text-[#001A57] uppercase tracking-wider mb-2"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Your role"
            className={inputClass}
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
            className={`${inputClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={formState === 'submitting'}
          className="btn-primary w-full py-4 text-base mt-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          {formState === 'submitting' ? 'Sending...' : 'Request a Strategy Call'}
        </button>
      </form>
    </div>
  );
}
