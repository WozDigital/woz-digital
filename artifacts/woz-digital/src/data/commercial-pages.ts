import { SITE_FAQS, type SiteFaq } from '@/data/site';

export type CommercialSection = {
  heading: string;
  body: string[];
};

export type CommercialPage = {
  slug:
    | 'ai-strategy-consultant-st-louis'
    | 'fractional-chief-ai-officer'
    | 'ai-consulting-midwest';
  eyebrow: string;
  title: string;
  description: string;
  h1: string;
  dek: string;
  sections: CommercialSection[];
  faqs: SiteFaq[];
};

function faqsByQuestion(...questions: string[]): SiteFaq[] {
  return questions.map((question) => {
    const match = SITE_FAQS.find((faq) => faq.question === question);
    if (!match) {
      throw new Error(`Missing published FAQ: ${question}`);
    }
    return match;
  });
}

export const commercialPages: CommercialPage[] = [
  {
    slug: 'ai-strategy-consultant-st-louis',
    eyebrow: 'St. Louis · AI Strategy',
    title: 'AI Strategy Consultant in St. Louis',
    description:
      'St. Louis AI strategy consulting for mid-market leaders who need a system, not another tool. Woz Digital works on site in the metro and remotely nationwide.',
    h1: 'An AI strategy consultant in St. Louis who will tell you the truth about it.',
    dek: 'The companies we work with do not need more AI. They need someone who will say what to adopt, what to protect, and what to leave alone.',
    sections: [
      {
        heading: 'Strategy first. St. Louis based.',
        body: [
          'Woz Digital is based in St. Louis, Missouri. We work with mid-market B2B companies across the St. Louis metro, Missouri, and the Midwest, and with teams nationwide through remote engagements. Workshops and working sessions run on site or virtually.',
          "I've spent 15+ years helping B2B organizations adopt technology and stay competitive. I've sold enterprise solutions to Fortune 1000 companies, managed offshore development teams, and watched from the inside as organizations spent millions on tools they never fully used.",
          'When AI hit, the same pattern was repeating. Companies racing to adopt, automating everything they could, and in the process erasing the very things that made them hard to compete with. The technology worked. The strategy did not.',
        ],
      },
      {
        heading: 'What an AI strategy engagement actually is',
        body: [
          "AI transformation isn't a project. It's a sequence of the right moves at the right time. We work with leaders through three phases of AI adoption, from building individual confidence all the way to organization-wide transformation.",
          'Warm-Up is where one person has a real win on real work. That confidence is what makes everything else possible: shared vocabulary, an executive briefing that is a decision-framing session rather than a demo day, and a clear picture of the quick wins hiding in plain sight.',
          "Operate is where individual adoption meets organizational architecture. One person using AI well is 10x. Ten people is 100x. The gap between them isn't technology. It's change management. Discovery plus a pilot proves a use case on real data before anyone talks about scale.",
        ],
      },
      {
        heading: 'What we are not',
        body: [
          'Not a technology vendor. We have no software to sell. Our only incentive is your clarity.',
          "Not a traditional consultancy. We don't build dependency. Every engagement is designed to make your team stronger, not more reliant on us.",
          'Not a training program that ends in slides. We teach skills. Every workshop is built around your real work, your real tools, and your real problems.',
        ],
      },
    ],
    faqs: faqsByQuestion(
      'Where does Woz Digital work?',
      'Who is Woz Digital a good fit for?',
      'What is the WOZ AI System?',
      'How is Woz Digital different from other AI consultancies?'
    ),
  },
  {
    slug: 'fractional-chief-ai-officer',
    eyebrow: 'Fractional AI Leadership',
    title: 'Fractional Chief AI Officer',
    description:
      'Fractional Chief AI Officer support from Woz Digital: roadmap, governance, and a method your team can run without a full-time hire.',
    h1: 'A fractional Chief AI Officer whose job is your team’s capability, not your dependency.',
    dek: 'Full embedded AI leadership for companies that are serious about sustained transformation, not one-off projects.',
    sections: [
      {
        heading: 'What this role actually owns',
        body: [
          'A fractional Chief AI Officer gives you executive-level AI leadership without a full-time hire. At Woz Digital, that means owning the AI roadmap, governance, and investment decisions alongside your leadership team: deciding what to build, in what order, and who runs it.',
          'For organizations that need sustained executive ownership, we lead the roadmap, governance, investment decisions, and cross-functional operating rhythm. Outcomes we already publish: AI governance and strategy at the executive level, cross-department AI coordination, and sustainable capability that outlasts any single engagement.',
          'The goal is not another strategy deck. We build the first workflow with you so your team can build the fourth without us.',
        ],
      },
      {
        heading: 'Where fractional leadership sits in the work',
        body: [
          "This is the Zoom phase of the WOZ methodology. AI isn't a separate initiative anymore. It's how your organization runs. Now the question is: what can you do that no one else in your industry can?",
          'Most organizations are not ready to start here. Warm-Up maps tools, people, and process and identifies the workflows worth building. Operate puts the first workflow into daily work with governance and adoption built in. Fractional leadership makes sense when proven work is already running, or when the executive team needs someone in the room who can hold the sequence.',
          'We are not the right choice if you want software built and hosted for you, or a program run entirely by outside consultants. We fit best when you want your team to own the result.',
        ],
      },
      {
        heading: 'How the commercial conversation starts',
        body: [
          'Every engagement begins with a no-obligation strategy call. This is a real conversation, not a sales pitch. Later phases run on a monthly retainer scoped to the work, typically a fraction of the fully loaded cost of a full-time AI executive. We structure pricing so each phase proves its value before you commit to the next one.',
          "Woz Digital exists to fix the gap between tools that work and strategy that doesn't. Not by making you dependent on us, but by finding the first place AI fits, building it with you, and leaving your team able to do the next one without us.",
        ],
      },
    ],
    faqs: faqsByQuestion(
      'What does a fractional Chief AI Officer do?',
      'What does AI consulting cost for a mid-market company?',
      'What is the WOZ AI System?',
      'Who is Woz Digital a good fit for?'
    ),
  },
  {
    slug: 'ai-consulting-midwest',
    eyebrow: 'Midwest · Mid-Market B2B',
    title: 'AI Consulting in the Midwest',
    description:
      'Midwest AI consulting from St. Louis. Woz Digital helps mid-market B2B companies turn scattered AI ideas into a system their team can run.',
    h1: 'Midwest AI consulting for companies that need a system, not a coast-to-coast pitch deck.',
    dek: 'Based in St. Louis. Working with mid-market B2B teams across Missouri, the Midwest, and the rest of the country.',
    sections: [
      {
        heading: 'Regional enough to show up. Clear enough to say no.',
        body: [
          'Woz Digital is based in St. Louis, Missouri. We work with clients across the St. Louis metro, Missouri, and the Midwest, and serve mid-market companies nationwide through remote engagements. Workshops and working sessions run on site or virtually.',
          'Mid-market B2B organizations in this region often have AI ideas, and maybe an early win or two, but no repeatable way to get from idea to running workflow. That is the gap we work in.',
          'We do not invent a street address to look larger. The work is the same whether we are in the room in St. Louis or on a working session with a team two states over: map the system, build the first workflow, leave the method.',
        ],
      },
      {
        heading: 'The method does not change with the zip code',
        body: [
          'The WOZ methodology is three phases of AI adoption. Each engagement begins where you are and builds toward where you need to be.',
          'Warm-Up: hands-on sessions for teams that have tools they are not using, or leaders who need their people up to speed fast. Operate: assess the highest-leverage opportunities, architect a solution, and prove it works. Zoom: fractional AI leadership when the organization is ready to run AI as how the business operates, not as a side project.',
          'Most AI consultancies focus on the technology. We focus on the people who have to use it. Dr. Bridget Wozniak, a licensed psychologist, was instrumental in shaping the method. AI adoption is not about teaching people to use tools. It is about understanding how people respond to change.',
        ],
      },
      {
        heading: 'What “good fit” means here',
        body: [
          'If you want software built and hosted for you, we are the wrong firm. If you want a program run entirely by outside consultants, same answer.',
          'If you want your team to own the result, and you want someone who has spent 15+ years in B2B enterprise technology to tell you the truth about the next move, start with a strategy call.',
          'See the anonymized case studies for the kind of work we already publish. We will not invent named clients, rankings, or testimonials to fill a Midwest landing page.',
        ],
      },
    ],
    faqs: faqsByQuestion(
      'Where does Woz Digital work?',
      'Who is Woz Digital a good fit for?',
      'What is the WOZ AI System?',
      'What does AI consulting cost for a mid-market company?'
    ),
  },
];

export function getCommercialPage(slug: string): CommercialPage | undefined {
  return commercialPages.find((page) => page.slug === slug);
}
