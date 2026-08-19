import { blogPosts } from '@/data/blog-posts';

export const SITE_URL = 'https://wozdigital.com';
export const SITE_NAME = 'Woz Digital';

export const PHONE_DISPLAY = '314-590-3707';
export const PHONE_E164 = '+1-314-590-3707';
export const PHONE_TEL = '+13145903707';

export const EMAIL_INFO = 'info@wozdigital.ai';
export const EMAIL_MATT = 'matt@wozdigital.ai';

export const LOCATION_LOCALITY = 'St. Louis';
export const LOCATION_REGION = 'Missouri';
export const LOCATION_REGION_CODE = 'MO';
export const LOCATION_LINE = 'St. Louis, Missouri';

export const FOUNDER_NAME = 'Matt Wozniak';

export const LINKEDIN_COMPANY = 'https://www.linkedin.com/company/woz-digital/';
export const LINKEDIN_MATT = 'https://www.linkedin.com/in/mattwozniak10/';

export const OG_IMAGE_PATH = '/opengraph.jpg';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

/** Lastmod for core URLs touched by this SEO pass. */
export const CORE_LASTMOD = '2026-08-19';

export type SiteFaq = {
  question: string;
  answer: string;
};

/** FAQ already published on the live How We Help page. Do not invent new claims. */
export const SITE_FAQS: SiteFaq[] = [
  {
    question: 'What does a fractional Chief AI Officer do?',
    answer:
      'A fractional Chief AI Officer gives you executive-level AI leadership without a full-time hire. At Woz Digital, that means owning the AI roadmap, governance, and investment decisions alongside your leadership team: deciding what to build, in what order, and who runs it. The goal is your team’s capability, not your dependency. We build your first workflow with you so your team can build the fourth without us.',
  },
  {
    question: 'What does AI consulting cost for a mid-market company?',
    answer:
      'Every Woz Digital engagement starts with a fixed-fee diagnostic, so you know the full cost before any ongoing commitment. Later phases run on a monthly retainer scoped to the work, typically a fraction of the fully loaded cost of a full-time AI executive. We structure pricing so each phase proves its value before you commit to the next one.',
  },
  {
    question: 'What is the WOZ AI System?',
    answer:
      'The WOZ AI System is our three-phase methodology. Warm-Up maps your tools, people, and process, and identifies the workflows worth building. Operate builds the first workflow in your real operations with governance and adoption built in. Zoom scales what works and transfers the method to your team. It was co-developed with Dr. Bridget Wozniak, a licensed psychologist, because adoption depends as much on how people respond to change as on the technology itself.',
  },
  {
    question: 'Where does Woz Digital work?',
    answer:
      'Woz Digital is based in St. Louis, Missouri. We work with clients across the St. Louis metro, Missouri, and the Midwest, and serve mid-market companies nationwide through remote engagements. Workshops and working sessions run on site or virtually.',
  },
  {
    question: 'Who is Woz Digital a good fit for?',
    answer:
      'Mid-market B2B organizations whose leaders have AI ideas, and maybe an early win or two, but no repeatable way to get from idea to running workflow. We fit best when you want your team to own the result. We’re not the right choice if you want software built and hosted for you, or a program run entirely by outside consultants.',
  },
  {
    question: 'How is Woz Digital different from other AI consultancies?',
    answer:
      'Most AI consulting leads with technology. We lead with the system: tools, people, and process in balance. The method is grounded in behavioral psychology, the background is 15+ years of B2B enterprise technology, and every engagement is designed so your team runs the result without us.',
  },
];

export type SitemapEntry = {
  path: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: number;
  lastModified: string;
  title: string;
  llmsDescription: string;
  includeInLlmsKeyPages?: boolean;
};

export const CORE_PAGES: SitemapEntry[] = [
  {
    path: '/',
    changefreq: 'weekly',
    priority: 1,
    lastModified: CORE_LASTMOD,
    title: 'Woz Digital',
    llmsDescription:
      'Homepage. AI strategy and executive advisory for mid-market leaders who need a repeatable system, not another tool.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/how-we-help',
    changefreq: 'monthly',
    priority: 0.9,
    lastModified: CORE_LASTMOD,
    title: 'How We Help',
    llmsDescription:
      'Services and the WOZ methodology: Warm-Up, Operate, and Zoom, from individual confidence to organization-wide capability.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/ai-strategy-consultant-st-louis',
    changefreq: 'monthly',
    priority: 0.85,
    lastModified: CORE_LASTMOD,
    title: 'AI Strategy Consultant in St. Louis',
    llmsDescription:
      'St. Louis-based AI strategy consulting for mid-market B2B leaders who need a system their team can run.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/fractional-chief-ai-officer',
    changefreq: 'monthly',
    priority: 0.85,
    lastModified: CORE_LASTMOD,
    title: 'Fractional Chief AI Officer',
    llmsDescription:
      'Fractional AI leadership: roadmap, governance, and capability transfer without a full-time hire.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/ai-consulting-midwest',
    changefreq: 'monthly',
    priority: 0.85,
    lastModified: CORE_LASTMOD,
    title: 'AI Consulting in the Midwest',
    llmsDescription:
      'Midwest AI consulting from St. Louis for mid-market companies that want implementation they can own.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/point-of-view',
    changefreq: 'monthly',
    priority: 0.8,
    lastModified: CORE_LASTMOD,
    title: 'What We Believe',
    llmsDescription: 'Point of view on AI adoption, leadership, and staying irreplaceably human.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/case-studies',
    changefreq: 'monthly',
    priority: 0.8,
    lastModified: CORE_LASTMOD,
    title: 'Case Studies',
    llmsDescription: 'Anonymized client engagements and outcomes. No named testimonials.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/about',
    changefreq: 'monthly',
    priority: 0.8,
    lastModified: CORE_LASTMOD,
    title: 'About',
    llmsDescription: 'Matt Wozniak, founder of Woz Digital. Based in St. Louis, Missouri.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/blog',
    changefreq: 'weekly',
    priority: 0.7,
    lastModified: CORE_LASTMOD,
    title: 'Blog',
    llmsDescription: 'Essays on AI strategy, adoption, and implementation.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/lets-talk',
    changefreq: 'monthly',
    priority: 0.7,
    lastModified: CORE_LASTMOD,
    title: "Let's Talk",
    llmsDescription: 'Request a no-obligation strategy call.',
    includeInLlmsKeyPages: true,
  },
  {
    path: '/privacy',
    changefreq: 'yearly',
    priority: 0.3,
    lastModified: CORE_LASTMOD,
    title: 'Privacy Policy',
    llmsDescription: 'How Woz Digital collects and uses information.',
  },
  {
    path: '/terms',
    changefreq: 'yearly',
    priority: 0.3,
    lastModified: CORE_LASTMOD,
    title: 'Terms of Service',
    llmsDescription: 'Terms of service for wozdigital.com.',
  },
];

export function absoluteUrl(path: string): string {
  if (path === '/') return SITE_URL;
  return `${SITE_URL}${path}`;
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl('/logo-navy.png'),
    image: absoluteUrl(OG_IMAGE_PATH),
    description:
      'Fractional AI strategy consultancy that helps mid-market B2B leaders turn scattered AI adoption into a repeatable system their business can run.',
    email: EMAIL_INFO,
    telephone: PHONE_E164,
    foundingDate: '2024',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: EMAIL_INFO,
      telephone: PHONE_E164,
      areaServed: 'US',
      availableLanguage: 'English',
    },
    knowsAbout: [
      'AI Strategy',
      'Fractional AI Leadership',
      'AI Governance',
      'AI Adoption',
      'AI Workflow Implementation',
      'Change Management',
    ],
    founder: {
      '@type': 'Person',
      name: FOUNDER_NAME,
      jobTitle: 'Founder & Fractional Chief AI Officer',
      url: absoluteUrl('/about'),
      image: absoluteUrl('/matt-wozniak.jpg'),
      sameAs: [LINKEDIN_MATT],
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: LOCATION_LOCALITY,
      addressRegion: LOCATION_REGION_CODE,
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'State', name: LOCATION_REGION },
      { '@type': 'City', name: LOCATION_LOCALITY },
    ],
    sameAs: [LINKEDIN_MATT, LINKEDIN_COMPANY],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function faqJsonLd(faqs: SiteFaq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildLlmsTxt(): string {
  const keyPages = CORE_PAGES.filter((page) => page.includeInLlmsKeyPages && page.path !== '/');
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_NAME} is a fractional AI strategy and implementation consultancy based in ${LOCATION_LINE},`,
    `> founded by ${FOUNDER_NAME}. It helps mid-market B2B leaders turn scattered AI ideas into a repeatable`,
    '> system their business can run: a diagnostic, a hands-on build of the first workflows with',
    '> governance and adoption, then handoff so the team runs it without us. Human-first AI: build client',
    '> capability, not dependency.',
    '>',
    `> Contact: ${EMAIL_INFO} | ${PHONE_E164} | ${LOCATION_REGION_CODE === 'MO' ? 'St. Louis, MO' : LOCATION_LINE}`,
    '',
    '## Key pages',
    '',
    ...keyPages.map((page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.llmsDescription}`),
    '',
    '## Blog',
    '',
    ...blogPosts.map(
      (post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.excerpt}`
    ),
    '',
    '## Optional',
    '',
    `- [Full article text](${absoluteUrl('/llms-full.txt')})`,
    '',
  ];
  return lines.join('\n');
}

export function buildLlmsFullTxt(): string {
  const sections = [
    `# ${SITE_NAME} - Full Site Content`,
    '',
    `> ${SITE_NAME} is a fractional AI strategy consultancy based in St. Louis, MO, founded by ${FOUNDER_NAME}.`,
    `> Site: ${SITE_URL} | Contact: ${absoluteUrl('/lets-talk')} | Phone: ${PHONE_DISPLAY} | Email: ${EMAIL_INFO}`,
    '',
    '---',
    '',
    '# How We Help',
    '',
    'AI transformation is not a project. It is a sequence of the right moves at the right time.',
    '',
    'We work with leaders through three phases of AI adoption, from building individual confidence all the way to organization-wide transformation.',
    '',
    '## Warm-Up',
    '',
    'It starts when one person has a real win on real work. That confidence is what makes everything else possible.',
    '',
    'Services: AI Workshop & Training, Executive Briefing.',
    '',
    '## Operate',
    '',
    "One person using AI well is 10x. Ten people is 100x. The gap between them isn't technology. It's change management.",
    '',
    'Services: Discovery + Pilot, AI Asset Factory.',
    '',
    '## Zoom',
    '',
    "AI isn't a separate initiative anymore. It's how your organization runs. Fractional AI Leadership provides embedded Chief AI Officer support: building, governing, and coaching across the organization.",
    '',
    '---',
    '',
    '# About',
    '',
    `${FOUNDER_NAME} founded ${SITE_NAME}. Based in ${LOCATION_LINE}.`,
    '',
    "I've spent 15+ years helping B2B organizations adopt technology and stay competitive. I've sold enterprise solutions to Fortune 1000 companies, managed offshore development teams, and watched from the inside as organizations spent millions on tools they never fully used.",
    '',
    `${SITE_NAME} exists to fix that gap. Not by building AI systems, but by helping the leaders responsible for these decisions think clearly about what to adopt, what to protect, and how to bring their people along for the ride.`,
    '',
    '---',
    '',
    '# Commercial pages',
    '',
    ...CORE_PAGES.filter((page) =>
      [
        '/ai-strategy-consultant-st-louis',
        '/fractional-chief-ai-officer',
        '/ai-consulting-midwest',
      ].includes(page.path)
    ).map((page) => `## ${page.title}\n\n${page.llmsDescription}\n\n${absoluteUrl(page.path)}\n`),
    '---',
    '',
  ];

  for (const post of blogPosts) {
    sections.push(`# ${post.title}`, '');
    sections.push(`Published: ${post.publishedDate} | Category: ${post.category} | URL: ${absoluteUrl(`/blog/${post.slug}`)}`);
    sections.push(`Author: ${FOUNDER_NAME}, Founder, ${SITE_NAME}`, '');
    sections.push(post.content, '', '---', '');
  }

  return sections.join('\n');
}
