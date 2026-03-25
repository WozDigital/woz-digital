import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { GradientNavyToCream } from '@/components/Dividers';

export const metadata: Metadata = {
  title: "Let's Talk | Woz Digital",
  description:
    'Request a strategy call with Woz Digital. A real conversation, not a sales pitch.',
};

const bullets = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A6FA5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 12h8M12 3v1m0 16v1m-7.07-2.93l.71-.71m12.72 0l.71.71M3 12h1m16 0h1m-2.93-7.07l-.71.71M5.64 5.64l-.71-.71" />
      </svg>
    ),
    text: "No pitch deck. Just an honest discussion about what's realistic for your organization.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A6FA5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    text: "No pressure. If we're not the right fit, we'll tell you and point you in the right direction.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A6FA5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    text: 'No jargon. We speak in business outcomes, not buzzwords.',
  },
];

export default function LetsTalkPage() {
  return (
    <>
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            Get in Touch
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white mb-6 max-w-2xl leading-tight">
            Let&rsquo;s Talk
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl leading-relaxed">
            This is a real conversation, not a sales pitch.
          </p>
        </div>
      </section>

      <GradientNavyToCream />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            <div className="lg:w-1/2">
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl lg:text-3xl text-[#001A57] mb-5">
                What to Expect
              </h2>
              <p className="font-[family-name:var(--font-montserrat)] text-[#333333] text-sm leading-relaxed mb-8">
                A 30-minute conversation focused entirely on your business.
                We&rsquo;ll talk about where you are with AI, where the gaps
                are, and whether there&rsquo;s a fit to work together.
              </p>

              <div className="flex flex-col gap-6">
                {bullets.map((b, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#4A6FA5]/10 flex items-center justify-center shrink-0 mt-0.5">
                      {b.icon}
                    </div>
                    <p className="font-[family-name:var(--font-montserrat)] text-[#333333] text-sm leading-relaxed">
                      {b.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
