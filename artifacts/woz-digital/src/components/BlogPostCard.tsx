import Link from 'next/link';
import { formatDate } from '@/data/blog-posts';
import type { BlogPost } from '@/data/blog-posts';

export default function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,26,87,0.06)] hover:shadow-[0_8px_24px_rgba(0,26,87,0.12)] hover:-translate-y-1 transition-all duration-300"
    >
      <div
        className="h-[200px] w-full"
        style={{
          background: 'linear-gradient(135deg, #020d2e 0%, #4A6FA5 100%)',
        }}
      />

      <div className="p-6">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium font-[family-name:var(--font-montserrat)] tracking-wide uppercase bg-[#4A6FA5]/10 text-[#4A6FA5] mb-3">
          {post.category}
        </span>

        <h3 className="font-[family-name:var(--font-raleway)] font-semibold text-xl text-[#001A57] mb-2 leading-snug line-clamp-2 group-hover:text-[#4A6FA5] transition-colors duration-200">
          {post.title}
        </h3>

        <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed line-clamp-3 mb-4">
          {post.excerpt}
        </p>

        <p className="font-[family-name:var(--font-montserrat)] text-[13px] text-[#7D7D7D]">
          {formatDate(post.publishedDate)} &middot; {post.readTime}
        </p>
      </div>
    </Link>
  );
}
