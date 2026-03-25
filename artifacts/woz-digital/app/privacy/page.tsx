import type { Metadata } from 'next';
import { GradientNavyToCream } from '@/components/Dividers';

export const metadata: Metadata = {
  title: 'Privacy Policy | Woz Digital',
  description: 'Woz Digital privacy policy. How we collect, use, and protect your information.',
};

const sections = [
  {
    title: 'Information We Collect',
    content: [
      '<strong>Information you provide directly:</strong> When you fill out a contact form, subscribe to our email list, or communicate with us, we may collect your name, email address, company name, job title, and any other details you choose to share.',
      '<strong>Information collected automatically:</strong> When you visit our site, we may automatically collect certain data through cookies and similar technologies, including your IP address, browser type, device information, pages visited, and referring URLs.',
    ],
  },
  {
    title: 'How We Use Your Information',
    intro: 'We use the information we collect to:',
    list: [
      'Respond to inquiries and communicate with you',
      'Send email content you have opted into, such as newsletters or insights',
      'Understand how visitors use our site so we can improve it',
      'Comply with legal obligations',
    ],
    content: ['We do not sell, rent, or trade your personal information to third parties.'],
  },
  {
    title: 'Third-Party Services',
    intro: 'We may use third-party tools to support our website and communications, including:',
    list: [
      'Analytics providers (e.g., Google Analytics) to understand site traffic and usage patterns',
      'Email platforms to manage subscriptions and deliver content',
      'Hosting providers to serve and maintain our website',
    ],
    content: ['These providers may collect data on our behalf and are governed by their own privacy policies. We encourage you to review them.'],
  },
  {
    title: 'Cookies',
    content: [
      'Our site may use cookies, small text files stored on your device, to enhance your browsing experience and collect analytics data. You can control or disable cookies through your browser settings, though some site features may not function as intended without them.',
    ],
  },
  {
    title: 'Data Retention',
    content: [
      'We retain your personal information only as long as necessary to fulfill the purposes described in this policy or as required by law. You may request deletion of your data at any time by contacting us.',
    ],
  },
  {
    title: 'Your Rights',
    intro: 'Depending on your location, you may have the right to:',
    list: [
      'Access the personal data we hold about you',
      'Request correction or deletion of your data',
      'Opt out of marketing communications at any time',
      'Object to or restrict certain data processing activities',
    ],
    content: ['To exercise any of these rights, contact us at the email address below.'],
  },
  {
    title: 'Security',
    content: [
      'We take reasonable measures to protect your information from unauthorized access, loss, or misuse. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.',
    ],
  },
  {
    title: 'Changes to This Policy',
    content: [
      'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last Updated" date. We encourage you to review this policy periodically.',
    ],
  },
  {
    title: 'Contact Us',
    content: [
      'If you have questions about this Privacy Policy or how we handle your data, please contact us at:',
    ],
    contact: true,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            Legal
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white leading-tight">
            Privacy Policy
          </h1>
        </div>
      </section>
      <GradientNavyToCream />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-[#001A57] text-base font-medium mb-2">
            Woz Digital (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates the website wozdigital.com.
          </p>
          <p className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed mb-4">
            This Privacy Policy explains how we collect, use, and protect your information when you visit our site or engage with our services.
          </p>
          <p className="font-[family-name:var(--font-montserrat)] text-[#595959]/60 text-xs mb-12">
            Last Updated: March 2026
          </p>

          {sections.map((s, i) => (
            <div key={i} className="mb-10">
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-xl text-[#001A57] mb-4">
                {s.title}
              </h2>

              {s.intro && (
                <p className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed mb-3">
                  {s.intro}
                </p>
              )}

              {s.list && (
                <ul className="list-disc list-outside pl-5 mb-3 space-y-1">
                  {s.list.map((item, j) => (
                    <li key={j} className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {s.content?.map((para, j) => (
                <p
                  key={j}
                  className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed mb-3"
                  dangerouslySetInnerHTML={{ __html: para }}
                />
              ))}

              {s.contact && (
                <div className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed mt-3">
                  <p className="font-medium text-[#001A57]">Woz Digital</p>
                  <p>St. Louis, MO</p>
                  <p>
                    <a
                      href="mailto:info@wozdigital.ai"
                      className="text-[#4A6FA5] hover:text-[#001A57] transition-colors"
                    >
                      info@wozdigital.ai
                    </a>
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
