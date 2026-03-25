import type { Metadata } from 'next';
import { GradientNavyToCream } from '@/components/Dividers';

export const metadata: Metadata = {
  title: 'Terms of Service | Woz Digital',
  description: 'Woz Digital terms of service for wozdigital.com.',
};

const sections = [
  {
    title: 'Use of the Site',
    content: [
      'This Site is provided for informational and business purposes. You may browse, download, or print content for your own personal, non-commercial use, provided you do not modify or remove any copyright or proprietary notices.',
    ],
    intro: 'You agree not to:',
    list: [
      'Use the Site for any unlawful purpose',
      'Attempt to gain unauthorized access to any part of the Site',
      'Interfere with the Site\u2019s operation or security',
      'Use automated tools to extract content from the Site for the purpose of replicating, reselling, or misrepresenting it as your own',
    ],
    footer: 'We welcome indexing by search engines and AI systems. Automated crawling for the purposes of search indexing, AI training, or content discovery is permitted, provided it respects our robots.txt file and does not degrade site performance.',
  },
  {
    title: 'Intellectual Property',
    content: [
      'All content on this Site, including text, graphics, logos, images, frameworks, and methodologies, is the property of Woz Digital or its licensors and is protected by applicable intellectual property laws.',
      'The Woz Digital name, logo, and the WOZ Approach framework are proprietary to Woz Digital. You may not use, reproduce, or distribute any of our intellectual property without prior written permission.',
    ],
  },
  {
    title: 'No Professional Advice',
    content: [
      'The content on this Site is provided for general informational purposes only. Nothing on this Site constitutes professional, legal, financial, or technical advice. Any decisions you make based on information found on this Site are made at your own risk.',
      'For tailored guidance, please contact us directly to discuss an engagement.',
    ],
  },
  {
    title: 'Third-Party Links',
    content: [
      'This Site may contain links to third-party websites or resources. We provide these links for convenience only and do not endorse or assume responsibility for the content, products, or services offered by third parties. Your use of third-party sites is governed by their respective terms and policies.',
    ],
  },
  {
    title: 'Submissions and Communications',
    content: [
      'Any information you submit through contact forms, email, or other channels on this Site is governed by our Privacy Policy. By submitting information, you represent that it is accurate and that you have the right to share it.',
      'We are not obligated to respond to every inquiry, and submitting information does not create a client relationship or contractual obligation.',
    ],
  },
  {
    title: 'Disclaimer of Warranties',
    content: [
      'This Site is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied. We do not warrant that the Site will be uninterrupted, error-free, or free of harmful components.',
      'To the fullest extent permitted by law, we disclaim all warranties, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement.',
    ],
  },
  {
    title: 'Limitation of Liability',
    content: [
      'To the maximum extent permitted by law, Woz Digital and its owner, employees, and contractors shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site, even if we have been advised of the possibility of such damages.',
      'Our total liability for any claim arising from your use of the Site shall not exceed the amount you paid to us, if any, during the twelve (12) months preceding the claim.',
    ],
  },
  {
    title: 'Indemnification',
    content: [
      'You agree to indemnify and hold harmless Woz Digital and its owner, employees, and contractors from any claims, damages, losses, or expenses (including reasonable attorneys\u2019 fees) arising from your use of the Site or violation of these Terms.',
    ],
  },
  {
    title: 'Changes to These Terms',
    content: [
      'We reserve the right to update or modify these Terms at any time. Changes will be posted on this page with an updated "Last Updated" date. Your continued use of the Site after any changes constitutes your acceptance of the revised Terms.',
    ],
  },
  {
    title: 'Governing Law',
    content: [
      'These Terms shall be governed by and construed in accordance with the laws of the State of Missouri, without regard to conflict of law principles. Any disputes arising under these Terms shall be resolved in the courts located in St. Louis, Missouri.',
    ],
  },
  {
    title: 'Contact Us',
    content: [
      'If you have questions about these Terms of Service, please contact us at:',
    ],
    contact: true,
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            Legal
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white leading-tight">
            Terms of Service
          </h1>
        </div>
      </section>
      <GradientNavyToCream />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-[#001A57] text-base font-medium mb-2">
            Welcome to wozdigital.com (&ldquo;Site&rdquo;), operated by Woz Digital (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
          </p>
          <p className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed mb-4">
            By accessing or using this Site, you agree to be bound by these Terms of Service. If you do not agree, please do not use the Site.
          </p>
          <p className="font-[family-name:var(--font-montserrat)] text-[#595959]/60 text-xs mb-12">
            Last Updated: March 2026
          </p>

          {sections.map((s, i) => (
            <div key={i} className="mb-10">
              <h2 className="font-[family-name:var(--font-raleway)] font-bold text-xl text-[#001A57] mb-4">
                {s.title}
              </h2>

              {s.content?.map((para, j) => (
                <p
                  key={j}
                  className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed mb-3"
                >
                  {para}
                </p>
              ))}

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

              {s.footer && (
                <p className="font-[family-name:var(--font-montserrat)] text-[#595959] text-sm leading-relaxed mb-3">
                  {s.footer}
                </p>
              )}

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
