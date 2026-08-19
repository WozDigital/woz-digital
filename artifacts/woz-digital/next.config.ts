import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    qualities: [75, 85, 90, 95],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  async redirects() {
    return [
      {
        source: '/insights',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/insights/:path*',
        destination: '/blog/:path*',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/lets-talk',
        permanent: true,
      },
      {
        source: '/advisory',
        destination: '/how-we-help',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'wozdigital.ai' }],
        destination: 'https://wozdigital.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.wozdigital.ai' }],
        destination: 'https://wozdigital.com/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/_not-found',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ];
  },
};

export default nextConfig;
