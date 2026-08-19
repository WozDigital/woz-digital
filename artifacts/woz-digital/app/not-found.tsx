import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'This page does not exist on Woz Digital.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  alternates: {
    canonical: 'https://wozdigital.com',
  },
};

export default function NotFound() {
  return (
    <section className="relative w-full min-h-[70vh] bg-[#020d2e] pt-36 pb-24 px-6 flex items-center">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
          404
        </p>
        <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white mb-6 leading-tight">
          This page is not here.
        </h1>
        <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl mx-auto leading-relaxed mb-10">
          The link may be old, or the page may have moved. Try How We Help, the blog, or start a conversation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/lets-talk" className="btn-primary px-8 py-4 text-base">
            Request a Strategy Call
          </Link>
          <Link href="/how-we-help" className="btn-outline-white px-8 py-4 text-base">
            How We Help
          </Link>
        </div>
      </div>
    </section>
  );
}
