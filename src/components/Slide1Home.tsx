import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';

export default function Slide1Home() {
  const { data: { slide1: data } } = useLanguage();
  
  const fadeUpProps = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col pt-20 px-6 md:px-12 bg-primary">
      {/* Hero Section */}
      <section id="home" className="min-h-[calc(100vh-5rem)] flex flex-col md:flex-row items-center py-8 relative overflow-hidden rounded-[40px] px-8 md:px-12 mb-12">
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_015952_e1deeb12-8fb7-4071-a42a-60779fc64ab6.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]"></div>
        </div>

        <motion.div {...fadeUpProps} className="w-full md:w-7/12 flex flex-col justify-center z-10">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand mb-4">
            {data.hero.subtitle}
          </span>
          <h1 className="font-serif text-[64px] md:text-[112px] leading-[0.9] italic font-bold text-text mb-8">
            {data.hero.title_part1}<span className="text-brand not-italic font-bold">{data.hero.title_part2}</span><br/>
            {data.hero.title_part3}<span className="text-brand not-italic font-bold">{data.hero.title_part4}</span>
          </h1>
          <p className="max-w-lg text-[15px] leading-relaxed text-text/80 mb-10">
            {data.hero.description}
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <a href="#about" className="bg-accent1 text-white px-8 py-4 rounded-full font-bold text-[12px] uppercase tracking-widest glow-accent hover:bg-brand transition-all inline-block">
              {data.hero.btn_explore}
            </a>
            <a href="#order" className="liquid-glass text-text px-8 py-4 rounded-full font-bold text-[12px] uppercase tracking-widest hover:bg-white/40 transition-all inline-block">
              {data.hero.btn_order}
            </a>
          </div>
        </motion.div>
        
        <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.2 }} className="w-full md:w-5/12 relative flex items-center justify-center mt-12 md:mt-0 z-10">
          <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-accent2/20 rounded-full blur-[80px]"></div>
          <div className="relative z-10 w-full aspect-square liquid-glass rounded-[40px] card-shadow flex flex-col p-8 rotate-3 transition-transform hover:rotate-0 duration-500">
            <div className="flex-grow border-2 border-dashed border-brand/20 rounded-2xl flex flex-col items-center justify-center bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url(${data.hero.mockup_image})` }}>
            </div>
            <div className="mt-6 flex justify-between items-end">
              <div className="space-y-2">
                <div className="w-12 h-1 bg-accent1"></div>
                <div className="w-24 h-1 bg-text/10"></div>
              </div>
              <div className="text-[32px] font-serif italic text-brand opacity-20">01</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* About Section Wrapper */}
      <div id="about">
        {/* About Section - Split Dashboard */}
        <section className="py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <motion.div {...fadeUpProps} className="md:col-span-7">
          <h2 className="font-serif text-4xl md:text-6xl font-bold italic text-brand mb-6">{data.about.question}</h2>
          <p className="text-text/80 leading-relaxed mb-8">{data.about.description1}</p>
          
          <h3 className="font-serif text-2xl font-bold text-text mb-4">{data.about.why_title}</h3>
          <p className="text-text/80 leading-relaxed mb-12">{data.about.why_description}</p>
          
          <div className="space-y-8">
            {data.about.values.map((val: any, idx: number) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center shrink-0 text-brand shadow-sm border border-brand/10">
                   <img src={val.icon} alt={val.title} className="w-6 h-6 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">{val.title}</h4>
                  <p className="text-sm text-text/70 leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.2 }} className="md:col-span-5 h-[600px] rounded-3xl overflow-hidden card-shadow">
          <div className="w-full h-full bg-surface bg-cover bg-center" style={{ backgroundImage: `url(${data.about.image})` }}>
             <div className="w-full h-full bg-black/10 flex items-center justify-center">
                 <span className="text-white/50 text-sm">Image Placeholder</span>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Box Content - Bento Grid */}
      <section className="py-24">
        <motion.div {...fadeUpProps} className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand mb-4 block">{data.box_content.title}</span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold italic text-brand mb-4">{data.box_content.subtitle}</h2>
          <p className="text-text/60">{data.box_content.description}</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 min-h-[600px]">
          {/* Grid Item 1: Board */}
          <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.1 }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="md:col-span-8 rounded-[24px] overflow-hidden bg-surface card-shadow border border-text/5 relative group min-h-[300px]">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${data.box_content.images[0]})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white font-serif text-3xl font-bold mb-3">{data.box_content.groups[0].title}</h3>
              <ul className="text-white/90 space-y-1.5 text-sm font-medium">
                {data.box_content.groups[0].items.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent1"></span>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
          {/* Grid Item 2: Cards */}
          <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.2 }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="md:col-span-4 rounded-[24px] overflow-hidden bg-surface card-shadow border border-text/5 relative group min-h-[300px]">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${data.box_content.images[1]})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white font-serif text-2xl font-bold mb-3">{data.box_content.groups[1].title}</h3>
              <ul className="text-white/90 space-y-1.5 text-sm font-medium">
                {data.box_content.groups[1].items.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent1"></span>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
          {/* Grid Item 3: Dice & Tokens */}
          <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.3 }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="md:col-span-6 rounded-[24px] overflow-hidden bg-surface card-shadow border border-text/5 relative group min-h-[250px]">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${data.box_content.images[2]})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white font-serif text-2xl font-bold mb-3">{data.box_content.groups[2].title}</h3>
              <ul className="text-white/90 space-y-1.5 text-sm font-medium">
                {data.box_content.groups[2].items.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent1"></span>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
          {/* Grid Item 4: Product Tokens */}
          <motion.div {...fadeUpProps} transition={{ duration: 0.6, delay: 0.4 }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="md:col-span-6 rounded-[24px] overflow-hidden bg-surface card-shadow border border-text/5 relative group min-h-[250px]">
             <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${data.box_content.images[3]})` }} />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white font-serif text-2xl font-bold mb-3">{data.box_content.groups[3].title}</h3>
              <ul className="text-white/90 space-y-1.5 text-sm font-medium">
                {data.box_content.groups[3].items.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent1"></span>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 pb-32">
        <motion.div {...fadeUpProps} className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-5xl font-bold italic text-brand mb-4">{data.gallery.title}</h2>
          <p className="text-text/60">{data.gallery.subtitle}</p>
        </motion.div>
        <motion.div {...fadeUpProps} transition={{ duration: 0.8, delay: 0.2 }} className="flex overflow-hidden pb-8 relative w-full pause-animation gap-6">
          <div className="flex gap-6 shrink-0 min-w-full animate-scroll">
            {data.gallery.images.map((img: string, i: number) => (
              <div key={i} className="min-w-[300px] md:min-w-[400px] h-[300px] rounded-2xl overflow-hidden card-shadow border border-text/5 shrink-0">
                <div className="w-full h-full bg-surface bg-cover bg-center transition-transform duration-700 hover:scale-110" style={{ backgroundImage: `url(${img})` }} />
              </div>
            ))}
          </div>
          <div className="flex gap-6 shrink-0 min-w-full animate-scroll" aria-hidden="true">
            {data.gallery.images.map((img: string, i: number) => (
              <div key={`dup-${i}`} className="min-w-[300px] md:min-w-[400px] h-[300px] rounded-2xl overflow-hidden card-shadow border border-text/5 shrink-0">
                <div className="w-full h-full bg-surface bg-cover bg-center transition-transform duration-700 hover:scale-110" style={{ backgroundImage: `url(${img})` }} />
              </div>
            ))}
          </div>
        </motion.div>
      </section>
      </div>
    </div>
  );
}
