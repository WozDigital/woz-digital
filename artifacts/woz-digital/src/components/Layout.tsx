import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FooterCTABand from './FooterCTABand';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const setupObserver = () => {
      const els = document.querySelectorAll('.reveal-on-scroll:not(.revealed)');
      els.forEach((el) => observer.observe(el));
    };

    setupObserver();

    const mutationObserver = new MutationObserver(setupObserver);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <FooterCTABand />
      <Footer />
    </div>
  );
}
