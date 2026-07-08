import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function NavigationDots() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const sections = ['#home', '#villages', '#order'];
    
    sections.forEach((sec, idx) => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top center',
        end: 'bottom center',
        onToggle: self => {
          if (self.isActive) setActiveIdx(idx);
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 flex flex-col space-y-6 z-40 hidden md:flex">
      {[0, 1, 2].map(idx => (
        <a 
          key={idx} 
          href={['#home', '#villages', '#order'][idx]}
          className={`rounded-full transition-all duration-300 ${activeIdx === idx ? 'w-2 h-2 bg-accent1 glow-accent' : 'w-1.5 h-1.5 bg-text/20 hover:bg-brand/40'}`}
        />
      ))}
    </div>
  );
}
