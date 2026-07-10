import { useState, useEffect, useRef } from 'react';
import { FiMenu, FiChevronDown, FiGlobe } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function Header({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { lang, setLang } = useLanguage();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Sync scroll status with Lenis if active
  useLenis((lenis) => {
    setIsScrolled(lenis.scroll > 30);
  });

  // Fallback native scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-40 flex w-full items-center justify-between px-6 transition-all duration-500 md:px-12 ${
        isScrolled
          ? 'bg-[#111111]/70 py-4 shadow-lg shadow-black/30 backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/50 to-transparent py-6 md:py-8'
      }`}
    >
      {/* Bottom border divider transitioning smoothly */}
      <div
        className={`pointer-events-none absolute bottom-0 left-0 h-[1px] w-full bg-white/10 transition-opacity duration-500 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <Link
        to="/"
        className="relative flex h-10 w-20 items-center overflow-visible"
      >
        <img
          src="/logo/logo_header.png"
          className="pointer-events-none absolute top-[44%] left-[-28px] h-44 w-auto -translate-y-1/2 object-contain brightness-0 invert select-none sm:left-[-32px] sm:h-48 md:left-[-34px] md:h-52"
          alt="Saigon Marina Logo"
        />
      </Link>
      <div className="flex items-center gap-6 sm:gap-8 text-xs font-light tracking-widest uppercase">
        <Link to="/menu" className="transition-colors hover:text-white/60">
          {lang === 'vi' ? 'THỰC ĐƠN' : 'MENU'}
        </Link>
        <Link to="/gallery" className="transition-colors hover:text-white/60">
          {lang === 'vi' ? 'THƯ VIỆN' : 'GALLERY'}
        </Link>
        <button
          onClick={onOpenBooking}
          className="transition-colors hover:text-white/60 cursor-none bg-transparent border-none p-0 text-xs font-light tracking-widest uppercase focus:outline-none"
        >
          {lang === 'vi' ? 'ĐẶT BÀN' : 'RESERVATION'}
        </button>
        
        {/* Multilingual Dropdown */}
        <div ref={dropdownRef} className="relative ml-2">
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="flex items-center gap-1.5 cursor-none text-xs font-light tracking-widest text-white/95 hover:text-white/60 transition-colors focus:outline-none uppercase"
          >
            <FiGlobe className="text-xs" />
            <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
            <FiChevronDown className={`text-xs transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
          </button>
          
          <AnimatePresence>
            {isLangOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-3.5 w-32 bg-[#111111]/90 border border-white/10 rounded-sm py-2 shadow-2xl backdrop-blur-xl z-50 flex flex-col"
              >
                <button
                  onClick={() => {
                    setLang('en');
                    setIsLangOpen(false);
                  }}
                  className={`px-4 py-2.5 text-left text-[10px] tracking-widest hover:bg-white/5 transition-colors cursor-none focus:outline-none uppercase ${lang === 'en' ? 'text-white font-normal' : 'text-white/40 font-light'}`}
                >
                  ENGLISH
                </button>
                <button
                  onClick={() => {
                    setLang('vi');
                    setIsLangOpen(false);
                  }}
                  className={`px-4 py-2.5 text-left text-[10px] tracking-widest hover:bg-white/5 transition-colors cursor-none focus:outline-none uppercase ${lang === 'vi' ? 'text-white font-normal' : 'text-white/40 font-light'}`}
                >
                  TIẾNG VIỆT
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
