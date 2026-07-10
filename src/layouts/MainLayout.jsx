import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ReactLenis, useLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

import CustomCursor from '../components/CustomCursor';
import IntroScreen from '../components/IntroScreen';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BookingModal from '../components/BookingModal';
import { LanguageProvider } from '../context/LanguageContext';

function ScrollControl({ isIntroActive, isBookingOpen }) {
  const lenis = useLenis();
  const { pathname } = useLocation();

  useEffect(() => {
    // Disable browser scroll restoration to prevent scroll position jump on F5
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    // Scroll window to top immediately on mount
    window.scrollTo(0, 0);
  }, []);

  // Reset scroll position on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  useEffect(() => {
    if (!lenis) return;
    if (isIntroActive || isBookingOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, isIntroActive, isBookingOpen]);

  return null;
}

export default function MainLayout() {
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <LanguageProvider>
      <ReactLenis root options={{ lerp: 0.08, duration: 1.2 }}>
        <ScrollControl
          isIntroActive={isIntroActive}
          isBookingOpen={isBookingOpen}
        />
        <div className="relative min-h-screen w-full overflow-x-clip bg-[#111111] font-sans text-[#F5F5F5] selection:bg-[#F5F5F5] selection:text-[#111111]">
          {/* Custom Animated Cursor */}
          <CustomCursor />

          {/* Global Navigation Header */}
          <Header onOpenBooking={() => setIsBookingOpen(true)} />

          {/* Main page viewport */}
          <main className="relative w-full">
            <Outlet
              context={{
                isIntroActive,
                onOpenBooking: () => setIsBookingOpen(true),
              }}
            />
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Booking modal */}
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
          />

          {/* IntroScreen overlays the application on first render */}
          <AnimatePresence>
            {isIntroActive && (
              <IntroScreen
                key="intro"
                onComplete={() => setIsIntroActive(false)}
              />
            )}
          </AnimatePresence>
        </div>
      </ReactLenis>
    </LanguageProvider>
  );
}
