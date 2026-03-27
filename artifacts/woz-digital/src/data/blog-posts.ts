export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedDate: string;
  readTime: string;
  heroImage?: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'from-prompt-engineering-to-intent-engineering',
    title: 'From Prompt Engineering to Context Engineering to Intent Engineering',
    excerpt:
      'The conversation around AI has evolved from crafting the perfect prompt to designing the right context. But the real shift is about something deeper.',
    category: 'Thought Leadership',
    publishedDate: '2026-03-15',
    readTime: '6 min read',
    content: `## The Evolution of How We Talk to Machines

When generative AI first entered the mainstream, the conversation centered on prompt engineering. How do you phrase the question so the model gives you a useful answer? Entire communities formed around the craft of writing the perfect prompt.

Then the conversation shifted. Context engineering emerged as the deeper discipline. It was no longer about the question itself but about everything surrounding it: the system prompt, the retrieved documents, the memory of prior interactions. The right context, it turned out, mattered more than the right words.

## Intent Is the Real Unlock

But there is a third shift happening, one that most organizations have not yet named. We are moving from context engineering to intent engineering. The question is no longer "What do I ask?" or even "What context do I provide?" It is "What am I actually trying to accomplish, and how do I align the entire system around that intent?"

Intent engineering is not a prompting technique. It is an organizational capability. It requires leaders to articulate what they want from AI at a strategic level, not just a tactical one. It means designing workflows, feedback loops, and governance structures that keep AI aligned with business objectives over time.

## Why This Matters for Leaders

For executives, this shift changes the conversation entirely. You do not need to become a prompt expert. You need to become an intent expert. You need to be able to say, with precision, what good looks like for your organization and then build the systems that keep AI pointed in that direction.

The companies that will win the next phase of AI adoption are not the ones with the best prompts. They are the ones with the clearest intent.`,
  },
  {
    slug: 'your-tech-stack-doesnt-matter',
    title: "Your Tech Stack Doesn't Matter",
    excerpt:
      "Companies keep asking which AI tools to buy. They're asking the wrong question entirely.",
    category: 'Contrarian Take',
    publishedDate: '2026-03-10',
    readTime: '4 min read',
    content: `## The Question Everyone Asks

Every week, an executive asks me some version of the same question: "Should we use OpenAI or Anthropic? Azure or AWS? Should we build or buy?" They want a definitive answer. They want someone to tell them which tool is the right one.

Here is my answer: it does not matter. Not yet.

## The Real Problem

The technology is moving so fast that any tool recommendation I give you today will be outdated in six months. The model you choose in March will be outperformed by something new in September. The platform you build on will release breaking changes before your team finishes onboarding.

What does not change that fast is your organization's ability to think clearly about what AI should do for your business. That is the real bottleneck, and no tool purchase solves it.

## What to Focus on Instead

Instead of evaluating tools, evaluate your team's readiness. Can your leaders articulate a clear AI strategy? Do your managers understand where AI adds value versus where it adds risk? Does your organization have the governance structures to deploy AI responsibly?

These are the questions that determine whether your AI investment pays off. The tech stack is a detail. The strategy is the foundation.

## The Uncomfortable Truth

Companies that obsess over tool selection are usually avoiding a harder conversation: they do not have a strategy. Picking a tool feels productive. It creates the illusion of progress. But without a clear vision for what AI should accomplish, even the best tools will underdeliver.

Start with the strategy. The tools will follow.`,
  },
  {
    slug: 'i-cant-believe-ai-is-here',
    title: "I Can't Believe AI Is Here",
    excerpt:
      'A personal reflection on watching the technology I have been building toward for a decade arrive all at once.',
    category: 'Thought Leadership',
    publishedDate: '2026-03-05',
    readTime: '7 min read',
    content: `## A Decade of Waiting

I have spent the better part of my career working at the intersection of technology and business strategy. For years, artificial intelligence was a promise. It was the thing that was always five years away. Demos were impressive but narrow. Real-world applications were brittle and expensive.

Then, almost overnight, everything changed.

## The Moment It Became Real

There was not a single moment when AI "arrived." It was more like a series of dominoes falling in rapid succession. Large language models went from research curiosity to business tool. Image generation went from novelty to production workflow. Code generation went from autocomplete to architecture.

What struck me was not the technology itself but the speed. In twenty years of working in tech, I had never seen capabilities advance this quickly. The gap between what AI could do last year and what it can do today is staggering.

## What I Have Learned

The most important thing I have learned in this moment is that the technology is not the hard part. The hard part is helping organizations adapt. It is helping leaders make sense of what is possible without getting swept up in the hype. It is building the bridge between what AI can do and what your business needs it to do.

That bridge does not build itself. It requires someone who understands both sides: the technology and the business. Someone who can translate between the engineers who build AI systems and the executives who deploy them.

## Why I Started Woz Digital

That is why I started Woz Digital. Not to sell AI tools or build AI products, but to help leaders navigate this moment with clarity and confidence. The technology is here. The question is whether your organization is ready to use it well.

I believe most organizations are closer to ready than they think. They just need someone to help them see it.`,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, count = 2): BlogPost[] {
  return blogPosts.filter((post) => post.slug !== currentSlug).slice(0, count);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
