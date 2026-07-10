import { motion } from 'framer-motion';
import { FiChevronDown, FiArrowRight } from 'react-icons/fi';
import { useOutletContext } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import MenuShowcase from '../components/MenuShowcase';
import ExperienceGallery from '../components/ExperienceGallery';
import WaterfrontSanctuary from '../components/WaterfrontSanctuary';
import StorytellingSection from '../components/StorytellingSection';
import DiningSpaces from '../components/DiningSpaces';
import BookingForm from '../components/BookingForm';

export default function HomePage() {
  const { isIntroActive } = useOutletContext() || {};
  const { lang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="w-full"
    >
      {/* Hero Section */}
      <header className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6">
        {/* Background Overlay with subtle texture gradient */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/40 to-black/80"></div>
        <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent)]"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover"
        >
          <source src="/video/sgm.mp4" type="video/mp4" />
        </video>

        {/* Center Logo - perfectly centered vertically & horizontally inside flex header */}
        {/* If the intro is active, hide it (opacity 0) to avoid double images. Once intro finishes (isIntroActive is false), snap to opacity 1 instantly with duration 0. */}
        <motion.div
          animate={{ opacity: isIntroActive ? 0 : 1 }}
          transition={{ duration: 0 }}
          className="relative z-20 flex h-auto w-[150px] flex-shrink-0 items-center justify-center sm:w-[240px] md:w-[360px]"
        >
          <div className="w-full">
            <img
              src="/logo/sg_marina.svg"
              className="pointer-events-none h-auto w-full object-contain invert select-none"
              alt="Saigon Marina Logo"
            />
          </div>
        </motion.div>

        {/* Slogan, Description & CTA positioned absolutely below the centered logo to prevent alignment shifts */}
        {/* If the intro is active, hide it. When the intro finishes, fade in smoothly over 0.8s with a 0.2s delay */}
        <div className="absolute top-[calc(50%+80px)] left-1/2 z-20 flex w-full max-w-xl -translate-x-1/2 flex-col items-center px-6 text-center sm:top-[calc(50%+120px)] md:top-[calc(50%+170px)]">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: isIntroActive ? 0 : 1,
              y: isIntroActive ? 10 : 0,
            }}
            transition={{ delay: isIntroActive ? 0 : 0.2, duration: 0.8 }}
            className="mt-3 sm:mt-0 md:mt-[-40px] lg:mt-[-60px] mb-6 font-serif text-xs tracking-[0.3em] text-[#E5E5E5] uppercase sm:text-sm md:text-base"
          >
            {lang === 'vi' ? 'TỪ ĐẠI DƯƠNG, CHẾ TÁC ĐẾN HOÀN HẢO' : 'FROM OCEAN, CRAFTED TO PERFECTION'}
          </motion.span>
        </div>

        {/* Scroll Indicator */}
        {/* If the intro is active, hide it. When the intro finishes, fade in smoothly over 0.8s with a 0.4s delay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isIntroActive ? 0 : 1 }}
          transition={{ delay: isIntroActive ? 0 : 0.4, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-white/40"
        >
          <span className="text-[9px] font-light tracking-[0.3em] uppercase">
            {lang === 'vi' ? 'Cuộn' : 'Scroll'}
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="text-sm"
          >
            <FiChevronDown />
          </motion.div>
        </motion.div>
      </header>

      {/* Menu Showcase Section */}
      <MenuShowcase />

      {/* Sticky Scroll Storytelling Section */}
      <StorytellingSection />

      {/* Waterfront Sanctuary Section */}
      <WaterfrontSanctuary />

      {/* Dining Spaces Section */}
      <DiningSpaces />

      {/* Experience Gallery Section */}
      <ExperienceGallery />

      {/* Table Booking Form Section */}
      <BookingForm />
    </motion.div>
  );
}
