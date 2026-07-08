import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { data: { general, slide3 }, language } = useLanguage();
  const { email, hotline, location } = general;
  const logo = slide3.footer_logo;

  return (
    <>
      {/* Fixed bottom info - Desktop only */}
      <div className="fixed bottom-8 left-12 hidden md:flex items-center space-x-12 z-40 liquid-glass px-6 py-3 rounded-full">
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-text/40 mb-1">Liên hệ</span>
          <span className="text-[11px] font-semibold text-text">{email}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-text/40 mb-1">Hotline</span>
          <span className="text-[11px] font-semibold text-text">{hotline}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-text/40 mb-1">Vị trí</span>
          <span className="text-[11px] font-semibold text-text">{location}</span>
        </div>
      </div>

      {/* Actual Footer at the bottom of the document */}
      <footer className="w-full py-16 border-t border-text/10 bg-surface mt-12 flex flex-col items-center text-center">
        <img src={logo} alt="Đà-Stination Logo" className="h-16 mb-8 opacity-80" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        <h2 className="font-serif text-3xl font-bold text-brand mb-8">ĐÀ-STINATION</h2>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-sm mb-12">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-text/40 mb-2">Liên hệ</span>
            <span className="font-semibold text-text">{email}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-text/40 mb-2">Hotline</span>
            <span className="font-semibold text-text">{hotline}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-text/40 mb-2">Vị trí</span>
            <span className="font-semibold text-text">{location}</span>
          </div>
        </div>
        <div className="w-full max-w-4xl h-[1px] bg-text/10 mb-8"></div>
        <p className="text-xs text-text/40 uppercase tracking-widest">&copy; {new Date().getFullYear()} Đà-Stination. All rights reserved.</p>
      </footer>
    </>
  );
}
