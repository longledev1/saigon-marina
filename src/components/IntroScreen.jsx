import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useAnimate } from 'framer-motion';

export default function IntroScreen({ onComplete }) {
  const [scope, animate] = useAnimate();
  const [isMeasured, setIsMeasured] = useState(false);
  
  const leftTextRef = useRef(null);
  const logoContainerRef = useRef(null);
  const rightTextRef = useRef(null);

  useLayoutEffect(() => {
    if (!leftTextRef.current || !logoContainerRef.current || !rightTextRef.current) return;

    // Get position metrics to calculate translation offsets
    const leftRect = leftTextRef.current.getBoundingClientRect();
    const logoRect = logoContainerRef.current.getBoundingClientRect();
    
    const logoWidth = logoRect.width;
    // The gap is the distance between the right edge of left text and the left edge of logo
    const gap = logoRect.left - leftRect.right;
    
    // To make them meet at the center with a standard space (approx 8px):
    // Left text translates right by: logoWidth / 2 + gap - 4
    // Right text translates left by: -(logoWidth / 2 + gap - 4)
    const leftXOffset = (logoWidth / 2) + gap - 4;
    const rightXOffset = -((logoWidth / 2) + gap - 4);

    // Apply initial animation states before page paint
    animate("#left-text", { x: leftXOffset, opacity: 0 }, { duration: 0 });
    animate("#right-text", { x: rightXOffset, opacity: 0 }, { duration: 0 });
    animate("#logo-animate", { opacity: 0, scale: 0.8, filter: "blur(10px)" }, { duration: 0 });
    animate("#ns-group-tag", { opacity: 0, y: 15 }, { duration: 0 });

    setIsMeasured(true);
  }, [animate]);

  useEffect(() => {
    if (!isMeasured) return;

    const runTimeline = async () => {
      // Giai đoạn 1: Tagline fade-in (0.8s)
      animate("#left-text", { opacity: 1 }, { duration: 0.8 });
      await animate("#right-text", { opacity: 1 }, { duration: 0.8 });

      // Giữ nguyên trong khoảng 1 giây
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Giai đoạn 2: Tách câu (1.0s, easeInOut)
      animate("#left-text", { x: 0 }, { duration: 1.0, ease: "easeInOut" });
      await animate("#right-text", { x: 0 }, { duration: 1.0, ease: "easeInOut" });

      // Giai đoạn 3: Logo & NS Group tag xuất hiện (1.0s, easeOut)
      animate("#ns-group-tag", { opacity: 1, y: 0 }, { duration: 1.2, ease: "easeOut" });
      await animate("#logo-animate", { 
        opacity: 1, 
        scale: 1, 
        filter: "none" 
      }, { 
        duration: 1.0, 
        ease: "easeOut" 
      });

      // Giữ nguyên trạng thái cuối trong 1.5 giây để người dùng chiêm ngưỡng
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // 1. Taglines bay ra 2 bên rìa trái/phải đồng thời mờ dần, logo GIỮ NGUYÊN ở giữa (0.8s)
      animate("#left-text", { x: -150, opacity: 0 }, { duration: 0.8, ease: "easeIn" });
      animate("#ns-group-tag", { y: 15, opacity: 0 }, { duration: 0.8, ease: "easeIn" });
      await animate("#right-text", { x: 150, opacity: 0 }, { duration: 0.8, ease: "easeIn" });

      // Giữ một nhịp ngắn (0.1s)
      await new Promise((resolve) => setTimeout(resolve, 100));

      // 2. Hòa tan màu nền đen của IntroScreen thành trong suốt (1.2s), logo giữ nguyên ở giữa
      await animate(scope.current, { 
        backgroundColor: "rgba(10, 10, 10, 0)"
      }, { 
        duration: 1.2, 
        ease: "easeInOut"
      });
      
      onComplete();
    };

    runTimeline();
  }, [isMeasured, animate, onComplete, scope]);

  return (
    <div
      ref={scope}
      className="fixed inset-0 z-50 flex h-full w-full items-center justify-center px-6"
      style={{ backgroundColor: "rgb(10, 10, 10)" }}
    >
      <div className="flex w-full max-w-6xl items-center justify-center">
        {/* Left column - takes 50% of remaining space, content aligned to the right */}
        <div className="flex-1 flex justify-end pr-2 sm:pr-4 md:pr-6">
          <div
            id="left-text"
            ref={leftTextRef}
            className="text-right font-sans text-[9px] font-normal tracking-[0.2em] whitespace-nowrap text-white uppercase select-none sm:text-[10px] md:text-sm"
          >
            A reflection between
          </div>
        </div>

        {/* Center column - fixed logo width */}
        <div
          id="logo-container"
          ref={logoContainerRef}
          className="flex w-[150px] flex-shrink-0 items-center justify-center sm:w-[240px] md:w-[360px]"
        >
          <div id="logo-animate" className="w-full">
            <img
              src="/logo/sg_marina.svg"
              className="pointer-events-none h-auto w-full object-contain invert select-none"
              alt="Saigon Marina Logo"
            />
          </div>
        </div>

        {/* Right column - takes 50% of remaining space, content aligned to the left */}
        <div className="flex-1 flex justify-start pl-2 sm:pl-4 md:pl-6">
          <div
            id="right-text"
            ref={rightTextRef}
            className="text-left font-sans text-[9px] font-normal tracking-[0.2em] whitespace-nowrap text-white uppercase select-none sm:text-[10px] md:text-sm"
          >
            Sea and desert
          </div>
        </div>
      </div>

      {/* Subtle NS GROUP member brand tagline */}
      <div 
        id="ns-group-tag"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 font-sans text-[8px] sm:text-[9px] tracking-[0.45em] text-white/45 uppercase select-none whitespace-nowrap text-center"
      >
        A member of NS GROUP
      </div>
    </div>
  );
}
