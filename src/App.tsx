import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PillarStrip } from './components/PillarStrip';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { CtaBanner } from './components/CtaBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { NAV_ITEMS } from './data/brandConfig';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenPortfolio = (index: number) => {
    setLightboxIndex(index);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <Header activeSection={activeSection} />

      <main className="flex-1">
        <Hero />
        <PillarStrip onSelectPortfolio={handleOpenPortfolio} />
        <AboutSection />
        <PortfolioSection onOpenLightbox={handleOpenPortfolio} />
        <ServicesSection />
        <CtaBanner />
        <ContactSection />
      </main>

      <Footer />

      <LightboxModal
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
