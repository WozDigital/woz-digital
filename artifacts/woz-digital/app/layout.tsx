import type { Metadata } from 'next';
import { Raleway, Montserrat } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FooterCTABand from '@/components/FooterCTABand';
import ScrollRevealProvider from '@/components/ScrollRevealProvider';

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
  title: {
    default: 'Woz Digital — AI Strategy & Executive Advisory',
    template: '%s | Woz Digital',
  },
  description:
    'Woz Digital helps senior executives cut through AI noise and take decisive action. Premium AI strategy consulting and executive advisory.',
  openGraph: {
    type: 'website',
    siteName: 'Woz Digital',
    title: 'Woz Digital — AI Strategy & Executive Advisory',
    description:
      'Helping executives cut through AI noise and take decisive action.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Woz Digital — AI Strategy & Executive Advisory',
    description:
      'Helping executives cut through AI noise and take decisive action.',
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
        <Navbar />
        <ScrollRevealProvider>
          <main>{children}</main>
        </ScrollRevealProvider>
        <FooterCTABand />
        <Footer />
      </body>
    </html>
  );
}
