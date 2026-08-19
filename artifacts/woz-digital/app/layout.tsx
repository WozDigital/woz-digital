import type { Metadata } from 'next';
import { Raleway, Montserrat } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollRevealProvider from '@/components/ScrollRevealProvider';
import NetworkTextureBg from '@/components/NetworkTextureBg';
import JsonLd from '@/components/JsonLd';
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  SITE_URL,
  organizationJsonLd,
  websiteJsonLd,
} from '@/data/site';

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-raleway',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Woz Digital | AI Strategy & Executive Advisory',
    template: '%s | Woz Digital',
  },
  description:
    'Woz Digital helps senior executives cut through AI noise and take decisive action. Premium AI strategy consulting and executive advisory.',
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: 'Woz Digital | AI Strategy & Executive Advisory',
    description:
      'Helping executives cut through AI noise and take decisive action.',
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Woz Digital | AI Strategy & Executive Advisory',
    description:
      'Helping executives cut through AI noise and take decisive action.',
    images: [OG_IMAGE_PATH],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${raleway.variable} ${montserrat.variable}`}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} aria-hidden="true">
          <NetworkTextureBg />
        </div>
        <div className="relative" style={{ zIndex: 1 }}>
          <Navbar />
          <ScrollRevealProvider>
            <main>{children}</main>
          </ScrollRevealProvider>
          <Footer />
        </div>
      </body>
    </html>
  );
}
