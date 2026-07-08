import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';

export default function Slide3Order() {
  const { data: { slide3: data } } = useLanguage();

  const fadeUpProps = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div id="order" className="relative w-full min-h-[80vh] flex flex-col md:flex-row items-center py-24 px-6 md:px-12 bg-primary">
      {/* Text side */}
      <motion.div {...fadeUpProps} className="w-full md:w-5/12 flex flex-col justify-center z-10 pr-0 md:pr-12 mb-12 md:mb-0">
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand mb-4">
          Sở hữu ngay
        </span>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] font-bold italic text-brand mb-6">
          {data.title}
        </h2>
        <p className="text-xl font-serif font-bold italic text-text/80 mb-6">
          {data.subtitle}
        </p>
        <p className="text-[15px] leading-relaxed text-text/70 mb-10">
          {data.description}
        </p>
        
        <div className="liquid-glass border border-text/5 rounded-2xl p-6 mb-10 card-shadow">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-text/50 mb-4">Bao gồm</h4>
          <ul className="space-y-3">
            {data.includes.map((item: string, i: number) => (
              <li key={i} className="flex items-center gap-3 text-sm font-medium text-text/90">
                <span className="w-1.5 h-1.5 rounded-full bg-accent1"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <a 
          href={data.order_link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-brand text-white px-10 py-5 rounded-full font-bold text-[13px] uppercase tracking-widest text-center hover:bg-accent1 transition-all glow-accent"
        >
          {data.btn_order}
        </a>
      </motion.div>
      
      {/* Image side */}
      <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.2 }} className="w-full md:w-7/12 relative flex items-center justify-center">
        <div className="absolute w-[120%] h-[120%] bg-accent2/10 rounded-full blur-[100px] -z-10"></div>
        <div className="relative w-full aspect-[4/5] md:aspect-square bg-surface rounded-[40px] card-shadow overflow-hidden group">
           <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: `url(${data.hero_image})` }} />
           <div className="absolute top-8 right-8 w-24 h-24 bg-contain bg-center bg-no-repeat drop-shadow-xl" style={{ backgroundImage: `url(${data.badge_image})` }} />
        </div>
      </motion.div>
    </div>
  );
}
