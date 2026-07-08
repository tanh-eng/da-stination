import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';

export default function Header() {
  const { language, setLanguage, data } = useLanguage();
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'villages', 'order'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initialize

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', vn: 'Trang chủ', en: 'Home' },
    { id: 'about', vn: 'Giới thiệu', en: 'About' },
    { id: 'villages', vn: 'Làng nghề', en: 'Villages' },
    { id: 'order', vn: 'Đặt hàng', en: 'Order' },
  ];

  return (
    <header className="fixed top-0 w-full h-20 px-6 md:px-12 flex items-center justify-between bg-glass border-b border-brand/10 z-50">
      <div className="flex items-center space-x-3">
        {data.general.header_logo ? (
          <img src={data.general.header_logo} alt="Đà-Stination Logo" className="w-auto h-16 object-contain" />
        ) : (
          <>
            <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center shadow-sm">
              <span className="text-primary font-serif font-bold text-xs">Đ-S</span>
            </div>
            <span className="font-serif text-xl font-bold tracking-tight text-brand drop-shadow-sm">ĐÀ-STINATION</span>
          </>
        )}
      </div>
      <nav className="hidden md:flex space-x-1 text-[11px] uppercase tracking-[0.2em] font-semibold text-text/60 relative liquid-glass rounded-full p-1.5 border border-brand/5">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveSection(item.id)}
            className={`relative px-5 py-2 transition-colors rounded-full z-10 flex items-center justify-center ${activeSection === item.id ? 'text-brand' : 'hover:text-brand'}`}
          >
            <span className="relative z-10">{language === 'vn' ? item.vn : item.en}</span>
            {activeSection === item.id && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-white/60 backdrop-blur-md rounded-full shadow-sm border border-white/50 -z-0"
                initial={false}
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
          </a>
        ))}
      </nav>
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-1 text-[11px] font-bold liquid-glass rounded-full p-1">
          <span 
            className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${language === 'vn' ? 'bg-brand text-white shadow-md' : 'text-text/60 hover:text-brand'}`}
            onClick={() => setLanguage('vn')}
          >
            VN
          </span>
          <span 
            className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${language === 'en' ? 'bg-brand text-white shadow-md' : 'text-text/60 hover:text-brand'}`}
            onClick={() => setLanguage('en')}
          >
            EN
          </span>
        </div>
      </div>
    </header>
  );
}
