import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import FeaturedOfferings from './components/FeaturedOfferings';
import WhyChooseSection from './components/WhyChooseSection';
import PortfolioSection from './components/PortfolioSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileQuickBar from './components/MobileQuickBar';
import { scrollToTarget, setLenisInstance } from './utils/scrollNavigation';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const mainRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window;

    let lenis = null;
    let tick = null;

    if (!prefersReducedMotion && !isTouchDevice) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      setLenisInstance(lenis);
      lenis.on('scroll', ScrollTrigger.update);

      tick = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Keep ScrollTrigger synchronized when fonts load or sections expand/collapse
    let refreshTimer = null;
    const scheduleRefresh = () => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleRefresh);
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainRef.current
        ? new ResizeObserver(scheduleRefresh)
        : null;

    if (resizeObserver && mainRef.current) {
      resizeObserver.observe(mainRef.current);
    }

    window.addEventListener('load', scheduleRefresh);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('load', scheduleRefresh);
      resizeObserver?.disconnect();
      if (tick) gsap.ticker.remove(tick);
      if (lenis) {
        setLenisInstance(null);
        lenis.destroy();
      }
    };
  }, []);

  const handleQuoteClick = useCallback((serviceName = '') => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    scrollToTarget('#enquiry');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F4EF] text-[#121210]">
        <Navbar onQuoteClick={handleQuoteClick} />
        <main ref={mainRef}>
          <Hero onQuoteClick={handleQuoteClick} />
          <TrustStrip />
          <AboutSection onQuoteClick={handleQuoteClick} />
          <ServicesSection onQuoteClick={handleQuoteClick} />
          <FeaturedOfferings onQuoteClick={handleQuoteClick} />
          <WhyChooseSection />
          <PortfolioSection onQuoteClick={handleQuoteClick} />
          <FaqSection />
          <ContactSection preselectedService={preselectedService} />
        </main>
        <Footer onQuoteClick={handleQuoteClick} />
        <MobileQuickBar onQuoteClick={handleQuoteClick} />
      </div>
    </MotionConfig>
  );
}
