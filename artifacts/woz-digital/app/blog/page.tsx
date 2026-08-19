import type { Metadata } from 'next';
import { blogPosts } from '@/data/blog-posts';
import BlogPostCard from '@/components/BlogPostCard';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Blog | AI Strategy Insights',
  description:
    'Perspectives on AI strategy, adoption, and implementation from Woz Digital. Practical thinking for executives navigating the AI shift.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <>
      <section className="bg-[#020d2e] pt-36 pb-20 px-6 text-center">
        <div className="max-w-7xl mx-auto relative z-10">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            Blog
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-[3.25rem] text-white mb-6 leading-tight">
            From Our Desk
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/60 text-base max-w-xl mx-auto leading-relaxed">
            Perspectives on AI strategy, adoption, and what we&rsquo;re seeing in the field.
          </p>
        </div>
      </section>

      <section className="bg-[#FAFBF3] pt-20 pb-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl md:text-3xl text-white mb-5 leading-tight">
            Have a question about AI strategy?
          </h2>
          <p className="font-[family-name:var(--font-montserrat)] text-white/60 text-sm leading-relaxed mb-8 max-w-2xl mx-auto">
            Every engagement begins with a no-obligation strategy call. Let&rsquo;s talk about what&rsquo;s possible for your organization.
          </p>
          <Link
            href="/lets-talk"
            className="btn-primary text-base px-8 py-4 hover-lift"
          >
            Request a Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
