import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { LucideArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Slide2Explore() {
  const { data: { slide2: data }, language } = useLanguage();

  const fadeUpProps = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div id="villages" className="relative w-full min-h-screen pt-24 px-6 md:px-12 bg-primary">
      <motion.div {...fadeUpProps} className="text-center mb-24 max-w-2xl mx-auto">
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand mb-4 block">Hành trình khám phá</span>
        <h2 className="font-serif text-5xl md:text-7xl font-bold italic text-brand mb-6">{data.title}</h2>
        <p className="text-text/70 leading-relaxed text-lg">{data.description}</p>
      </motion.div>

      <div className="space-y-32 pb-32">
        {data.villages.map((village: any, idx: number) => {
          const isEven = idx % 2 !== 0; // 0-indexed, so 1, 3, 5 are even visually
          return (
            <div key={village.id} className={`flex flex-col ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 md:gap-24 items-center`}>
              {/* Image side */}
              <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.1 }} className="w-full md:w-1/2">
                <div className="w-full aspect-[4/3] rounded-[32px] overflow-hidden card-shadow relative group">
                  <div className="absolute inset-0 bg-surface bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${village.hero_image})` }} />
                  {/* Overlay for aesthetic */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                     <span className="text-white font-serif text-xl italic">{village.name}</span>
                  </div>
                </div>
              </motion.div>

              {/* Content side */}
              <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.3 }} className="w-full md:w-1/2 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-brand font-serif italic text-4xl opacity-30">0{village.id}</span>
                  <div className="h-[1px] w-12 bg-brand/30"></div>
                </div>
                <h3 className="font-serif text-4xl md:text-5xl font-bold italic text-brand mb-3">{village.name}</h3>
                <p className="text-[11px] uppercase tracking-widest text-text/50 font-bold mb-8 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent1 inline-block"></span>
                  {village.location}
                </p>
                
                <p className="text-text/80 leading-relaxed mb-6 font-medium">
                  {village.summary}
                </p>
                
                <p className="text-text/70 leading-relaxed text-sm mb-8">
                  {village.history}
                </p>

                <div className="liquid-glass p-6 rounded-2xl border border-brand/5 mb-8">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand mb-3">Nguyên liệu thu thập</h4>
                  <p className="font-serif text-lg font-bold text-text mb-4">{village.ingredients}</p>
                  <div className="h-16 w-full bg-cover bg-left" style={{ backgroundImage: `url(${village.ingredients_image})` }} />
                </div>

                <button className="flex items-center gap-3 text-[12px] uppercase tracking-widest font-bold text-accent1 group hover:text-brand transition-colors w-fit">
                  Khám phá thêm
                  <div className="w-8 h-8 rounded-full border border-accent1/30 flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-all group-hover:border-transparent">
                    <LucideArrowRight size={14} />
                  </div>
                </button>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
