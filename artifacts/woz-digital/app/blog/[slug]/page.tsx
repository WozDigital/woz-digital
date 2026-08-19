import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogPost, getRelatedPosts, formatDate } from '@/data/blog-posts';
import BlogPostCard from '@/components/BlogPostCard';
import { pageMetadata } from '@/lib/metadata';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: 'Post Not Found' };

  const meta = pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: 'article',
  });

  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: post.publishedDate,
    },
  };
}

function renderContent(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith('## ')) {
      elements.push(
        <h2
          key={key++}
          className="font-[family-name:var(--font-raleway)] font-semibold text-[28px] text-[#001A57] mt-12 mb-4 leading-tight"
        >
          {trimmed.slice(3)}
        </h2>
      );
    } else if (trimmed.startsWith('### ')) {
      elements.push(
        <h3
          key={key++}
          className="font-[family-name:var(--font-raleway)] font-semibold text-[22px] text-[#001A57] mt-8 mb-3 leading-tight"
        >
          {trimmed.slice(4)}
        </h3>
      );
    } else {
      elements.push(
        <p
          key={key++}
          className="font-[family-name:var(--font-montserrat)] text-[17px] text-[#333333] leading-[1.8] mb-6"
        >
          {trimmed}
        </p>
      );
    }
  }

  return elements;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(slug, 2);

  return (
    <>
      <section className="bg-[#020d2e] pt-36 pb-16 px-6 text-center">
        <div className="max-w-3xl mx-auto relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium font-[family-name:var(--font-montserrat)] tracking-wide uppercase bg-[#4A6FA5]/15 text-[#4A6FA5] mb-6">
            {post.category}
          </span>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-3xl lg:text-[2.75rem] text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/50 text-sm">
            {formatDate(post.publishedDate)} &middot; {post.readTime}
          </p>
        </div>
      </section>

      <section className="bg-[#FAFBF3] py-16 lg:py-20 px-6">
        <article className="max-w-[720px] mx-auto">
          {renderContent(post.content)}
        </article>

        <div className="max-w-[720px] mx-auto mt-16">
          <div className="border-t border-[#001A57]/10 pt-10 pb-10 text-center">
            <p className="font-[family-name:var(--font-montserrat)] font-medium text-base text-[#001A57] mb-1">
              Matt Wozniak
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#7D7D7D] mb-3">
              Founder, Woz Digital
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#7D7D7D] italic">
              &ldquo;Your AI strategy partner from clarity to execution.&rdquo;
            </p>
          </div>
          <div className="border-t border-[#001A57]/10" />
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="bg-[#FAFBF3] pb-20 lg:pb-28 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-[family-name:var(--font-raleway)] font-semibold text-2xl text-[#001A57] mb-8 text-center">
              More from our desk
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedPosts.map((related) => (
                <BlogPostCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-10 lg:py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl md:text-3xl text-white mb-5 leading-tight">
            Ready to talk about what&rsquo;s possible?
          </h2>
          <p className="font-[family-name:var(--font-montserrat)] text-white/60 text-sm leading-relaxed mb-8 max-w-2xl mx-auto">
            Every engagement begins with a no-obligation strategy call.
          </p>
          <Link
            href="/lets-talk"
            className="btn-primary text-base px-8 py-4 hover-lift"
          >
            Request a Strategy Call
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedDate,
            author: {
              '@type': 'Person',
              name: 'Matt Wozniak',
              url: 'https://wozdigital.com/about',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Woz Digital',
              url: 'https://wozdigital.com',
            },
          }),
        }}
      />
    </>
  );
}
