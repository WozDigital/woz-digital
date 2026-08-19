import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blog-posts';
import { CORE_PAGES, absoluteUrl } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const core = CORE_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.lastModified,
    changeFrequency: page.changefreq,
    priority: page.priority,
  }));

  const posts = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.publishedDate,
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [...core, ...posts];
}
