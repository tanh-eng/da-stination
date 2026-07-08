import React, { useEffect, useRef } from 'react';
import Header from './components/Header';
import Slide1Home from './components/Slide1Home';
import Slide2Explore from './components/Slide2Explore';
import Slide3Order from './components/Slide3Order';
import NavigationDots from './components/NavigationDots';
import Footer from './components/Footer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LanguageProvider } from './contexts/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Reveal animations for sections
    const sections = gsap.utils.toArray('section, #villages > div, #order');
    sections.forEach((sec: any) => {
      gsap.fromTo(sec, 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }, { scope: container });

  return (
    <LanguageProvider>
      <div ref={container} className="w-full bg-primary font-sans text-text overflow-x-hidden selection:bg-accent1 selection:text-white">
        <Header />
        <NavigationDots />
        <main>
          <Slide1Home />
          <Slide2Explore />
          <Slide3Order />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
