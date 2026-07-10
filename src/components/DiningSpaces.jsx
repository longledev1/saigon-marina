import { useState, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function DiningSpaces() {
  const { lang } = useLanguage();
  const spaces = [
    {
      id: 'rivia',
      title: lang === 'vi' ? 'Phòng VIP Rivia' : 'Rivia VIP Room',
      subtitle: lang === 'vi' ? 'Cảm hứng Địa Trung Hải' : 'Mediterranean Inspiration',
      number: '01',
      description:
        lang === 'vi'
          ? 'Không gian ngập tràn ánh sáng với gam màu lam ngọc và trắng chủ đạo, lấy cảm hứng từ bờ biển Pháp sang trọng. Phù hợp cho những bữa tiệc tối lãng mạn bên sông.'
          : 'A sun-drenched space dominated by turquoise and white tones, inspired by the luxurious French Riviera. Perfect for romantic riverside dinners.',
      image: '/images/homepage/rivia.png',
    },
    {
      id: 'monaco',
      title: lang === 'vi' ? 'Phòng VIP Monaco' : 'Monaco VIP Room',
      subtitle: lang === 'vi' ? 'Đẳng cấp Vương quyền' : 'Royal Prestige',
      number: '02',
      description:
        lang === 'vi'
          ? 'Chất liệu gỗ sồi tối màu, da bò thuộc thượng hạng và những chi tiết bọc đồng cổ điển tái hiện không gian khoang VIP của du thuyền siêu sang tại Monaco.'
          : 'Dark oakwood, premium tanned leather, and vintage brass detailing recreate the luxurious VIP cabin of a superyacht in Monaco.',
      image: '/images/homepage/monaco.png',
    },
    {
      id: 'corridor',
      title: lang === 'vi' ? 'Hành lang Hướng Sông' : 'Riverview Corridor',
      subtitle: lang === 'vi' ? 'Nhịp điệu Sóng nước' : 'Rhythm of the Waves',
      number: '03',
      description:
        lang === 'vi'
          ? 'Lối đi lộng gió bên vách kính cao kịch trần, mở ra góc nhìn ôm trọn dòng sông đang lững lờ trôi, đưa lối thực khách vào một thế giới ẩm thực huyền ảo.'
          : 'A breezy passage flanked by floor-to-ceiling glass, opening to a panoramic view of the gently flowing river, guiding guests into an enchanting culinary world.',
      image: '/images/homepage/hanhlang.png',
    },
  ];

  const containerRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  // Framer Motion spring values for smooth magnetic cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 280, mass: 0.6 };
  const imageX = useSpring(mouseX, springConfig);
  const imageY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    // Center the w-[400px] h-[280px] portal window directly under the mouse cursor
    mouseX.set(e.clientX - rect.left - 200);
    mouseY.set(e.clientY - rect.top - 140);
  };

  // Motion variants for scroll entry animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex w-full flex-col items-center overflow-hidden border-t border-white/5 bg-[#07090C] px-6 py-24 sm:px-10 sm:py-32 md:px-16 md:py-40"
    >
      {/* Soft ambient background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/3 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.003] blur-[140px]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="z-10 flex w-full max-w-[1360px] flex-col items-start"
      >
        {/* Section Header */}
        <div className="mb-16 flex max-w-2xl flex-col items-start px-2 select-none sm:mb-20">
          <motion.span
            variants={itemVariants}
            className="mb-3 font-sans text-[10px] font-medium tracking-[0.3em] text-white/40 uppercase sm:text-xs"
          >
            {lang === 'vi' ? 'KHÔNG GIAN ĐỘC BẢN' : 'EXCLUSIVE SPACES'}
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="mb-4 font-serif text-3xl font-light tracking-wide text-white uppercase sm:text-4xl lg:text-5xl"
          >
            {lang === 'vi' ? 'Kiến Trúc Không Gian' : 'Spatial Architecture'}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="font-sans text-xs leading-relaxed font-light text-white/50 sm:text-sm"
          >
            {lang === 'vi'
              ? 'Mỗi phòng VIP tại Saigon Marina được thiết kế như một tác phẩm nghệ thuật sắp đặt riêng biệt, giao thoa giữa hơi thở đại dương và tinh hoa kiến trúc thượng lưu.'
              : 'Each VIP room at Saigon Marina is designed as a distinct installation art piece, where the breath of the ocean intersects with the essence of elite architecture.'}
          </motion.p>
        </div>

        {/* Vertical List of Spaces */}
        <div className="z-10 flex w-full flex-col border-t border-white/10">
          {spaces.map((space, index) => {
            const isHovered = hoveredIndex === index;
            const isAnyHovered = hoveredIndex !== null;
            const isDimmed = isAnyHovered && !isHovered;
            const isMobileActive = mobileActiveIndex === index;

            return (
              <motion.div
                key={space.id}
                variants={itemVariants}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`border-b border-white/10 transition-all duration-500 ${isDimmed ? 'opacity-30 blur-[0.5px]' : 'blur-0 opacity-100'}`}
              >
                {/* Interactive Row Button */}
                <button
                  onClick={() =>
                    setMobileActiveIndex(isMobileActive ? null : index)
                  }
                  className="group flex w-full cursor-pointer items-center justify-between py-8 text-left focus:outline-none sm:py-10"
                >
                  <div className="flex items-center gap-6 sm:gap-10">
                    {/* Serial Number */}
                    <span className="font-sans text-[10px] tracking-[0.2em] text-white/30 transition-colors duration-300 group-hover:text-white/55 sm:text-xs">
                      {space.number}
                    </span>

                    {/* Title & Subtitle */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                      <h3 className="font-serif text-2xl font-light tracking-wide text-white uppercase sm:text-3xl lg:text-4xl">
                        {space.title}
                      </h3>
                      <span className="font-sans text-[9px] tracking-[0.25em] text-white/40 uppercase transition-colors duration-300 group-hover:text-white/60 sm:text-[10px]">
                        {space.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Active Indicator Arrow */}
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 transition-colors duration-300 select-none group-hover:border-white/40">
                    <motion.div
                      animate={{ rotate: isMobileActive ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center justify-center text-xs text-white/40 group-hover:text-white"
                    >
                      <svg
                        className="h-3 w-3 fill-none stroke-current stroke-2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </motion.div>
                  </div>
                </button>

                {/* Collapsible Content Panel (Opens on Hover on Desktop / Tap on Mobile) */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isHovered || isMobileActive ? 'auto' : 0,
                    opacity: isHovered || isMobileActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-6 pr-6 pb-8 pl-10 sm:pl-16 lg:flex-row lg:items-end lg:justify-between">
                    {/* Room Description */}
                    <p className="max-w-xl font-sans text-xs leading-relaxed font-light text-white/50 sm:text-sm">
                      {space.description}
                    </p>

                    {/* Mobile/Tablet Inline Image (Visible on touch screens, hidden on desktop lg) */}
                    <div className="block aspect-[16/10] w-full overflow-hidden rounded-t-full border border-white/10 bg-white/[0.02] p-1 shadow-xl select-none sm:max-w-md lg:hidden">
                      <div className="relative h-full w-full overflow-hidden rounded-t-full">
                        <img
                          src={space.image}
                          className="h-full w-full object-cover"
                          alt={space.title}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-black/10" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= DESKTOP FLOATING PORTAL WINDOW ================= */}
        {/* Arch-shaped stone portal that floats smoothly behind the cursor */}
        <motion.div
          style={{
            x: imageX,
            y: imageY,
            position: 'absolute',
            left: 0,
            top: 0,
          }}
          animate={{
            opacity: hoveredIndex !== null ? 1 : 0,
            scale: hoveredIndex !== null ? 1 : 0.8,
          }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="pointer-events-none z-30 hidden h-[280px] w-[400px] overflow-hidden rounded-t-[200px] border border-white/10 bg-[#121110]/35 p-1 shadow-2xl backdrop-blur-md lg:block"
        >
          <div className="relative h-full w-full overflow-hidden rounded-t-[200px]">
            {spaces.map((space, index) => {
              const isActive = hoveredIndex === index;
              return (
                <motion.div
                  key={space.id}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 1.05,
                  }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <img
                    src={space.image}
                    alt={space.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/10" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
