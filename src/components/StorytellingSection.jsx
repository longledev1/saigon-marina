import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function StorytellingSection() {
  const { lang } = useLanguage();
  const containerRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);

  // Bind scroll progress to the parent height container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Track active scene index for pagination indicator
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.15) setActiveScene(0);
    else if (latest >= 0.15 && latest < 0.42) setActiveScene(1);
    else if (latest >= 0.42 && latest < 0.67) setActiveScene(2);
    else if (latest >= 0.67 && latest < 0.92) setActiveScene(3);
    else setActiveScene(4);
  });

  // 1. Intro Scene Transformations (0% - 15%)
  const introOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.15],
    [1, 1, 0]
  );
  const introY = useTransform(scrollYProgress, [0, 0.15], [0, -30]);
  const introBgOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  // 2. Scene 1 Transformations (20% - 45%)
  const s1Opacity = useTransform(
    scrollYProgress,
    [0.12, 0.18, 0.35, 0.42],
    [0, 1, 1, 0]
  );
  const s1Y = useTransform(
    scrollYProgress,
    [0.12, 0.18, 0.35, 0.42],
    [30, 0, 0, -30]
  );
  const s1Scale = useTransform(
    scrollYProgress,
    [0.12, 0.18, 0.35, 0.42],
    [1.05, 1, 1, 0.98]
  );

  // 3. Scene 2 Transformations (45% - 70%)
  const s2Opacity = useTransform(
    scrollYProgress,
    [0.38, 0.44, 0.6, 0.67],
    [0, 1, 1, 0]
  );
  const s2Y = useTransform(
    scrollYProgress,
    [0.38, 0.44, 0.6, 0.67],
    [30, 0, 0, -30]
  );
  const s2Scale = useTransform(
    scrollYProgress,
    [0.38, 0.44, 0.6, 0.67],
    [1.05, 1, 1, 0.98]
  );

  // 4. Scene 3 Transformations (70% - 100%)
  const s3Opacity = useTransform(
    scrollYProgress,
    [0.63, 0.69, 0.85, 0.92],
    [0, 1, 1, 0]
  );
  const s3Y = useTransform(
    scrollYProgress,
    [0.63, 0.69, 0.85, 0.92],
    [30, 0, 0, -30]
  );
  const s3Scale = useTransform(
    scrollYProgress,
    [0.63, 0.69, 0.85, 0.92],
    [1.05, 1, 1, 0.98]
  );

  // 5. Scene 4 Transformations (100%)
  const s4Opacity = useTransform(scrollYProgress, [0.88, 0.94, 1.0], [0, 1, 1]);
  const s4Y = useTransform(scrollYProgress, [0.88, 0.94], [30, 0]);
  const s4Scale = useTransform(
    scrollYProgress,
    [0.88, 0.94, 1.0],
    [1.05, 1, 1]
  );

  return (
    <div
      ref={containerRef}
      className="relative h-[500vh] w-full border-t border-white/5 bg-[#111111]"
    >
      {/* Pinned Sticky Frame */}
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden">
        {/* ================= BACKGROUND IMAGES LAYER ================= */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-[#111111] select-none">
          {/* Intro Background: Dark water reflection with Logo */}
          <motion.div
            style={{
              opacity: introBgOpacity,
              display: activeScene === 0 ? 'block' : 'none',
              backgroundImage:
                "url('https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=1800')",
            }}
            className="absolute inset-0 bg-cover bg-center"
          >
            {/* Sea & Desert Gradient Overlay (Midnight Navy to Copper Bronze) */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#081018]/92 via-[#0D1219]/90 to-[#18120E]/92" />
          </motion.div>

          {/* Scene 1 Background: Chef cooking/plating */}
          <motion.div
            style={{
              opacity: s1Opacity,
              scale: s1Scale,
              display:
                activeScene === 0 || activeScene === 1 ? 'block' : 'none',
              backgroundImage: "url('/images/homepage/bep_ns.png')",
            }}
            className="absolute inset-0 bg-cover bg-center"
          />

          {/* Scene 2 Background: Fresh lobster platter */}
          <motion.div
            style={{
              opacity: s2Opacity,
              scale: s2Scale,
              display:
                activeScene === 1 || activeScene === 2 ? 'block' : 'none',
              backgroundImage: "url('/images/homepage/hai_san.png')",
            }}
            className="absolute inset-0 bg-cover bg-center"
          />

          {/* Scene 3 Background: Yacht Harbour sunset */}
          <motion.div
            style={{
              opacity: s3Opacity,
              scale: s3Scale,
              display:
                activeScene === 2 || activeScene === 3 ? 'block' : 'none',
              backgroundImage: "url('/images/homepage/saigon_marina.png')",
            }}
            className="absolute inset-0 bg-cover bg-center"
          />

          {/* Scene 4 Background: Luxury Private dining lounge */}
          <motion.div
            style={{
              opacity: s4Opacity,
              scale: s4Scale,
              display:
                activeScene === 3 || activeScene === 4 ? 'block' : 'none',
              backgroundImage: "url('/images/homepage/vip.png')",
            }}
            className="absolute inset-0 bg-cover bg-center"
          />

          {/* Subtle bottom-to-top gradient overlay only for text legibility, leaving the main background image bright and clear */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#111111]/70 via-transparent to-black/10" />
        </div>

        {/* ================= EDITORIAL CONTENT LAYERS ================= */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-6 sm:p-12 md:p-24">
          {/* INTRO CONTENT */}
          <motion.div
            style={{
              opacity: introOpacity,
              y: introY,
              display: activeScene === 0 ? 'flex' : 'none',
            }}
            className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none"
          >
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 0.5, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 block font-sans text-[10px] font-medium tracking-[0.4em] text-white uppercase sm:text-xs"
            >
              SAIGON MARINA
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 1.0,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-w-4xl font-serif text-3xl leading-tight font-light tracking-wide text-white uppercase select-none sm:text-5xl lg:text-6xl xl:text-4xl"
            >
              {lang === 'vi' ? (
                <>
                  Nơi hải sản, không gian <br className="hidden sm:block" />
                  và những <span className="font-normal italic">trải nghiệm</span> gặp nhau
                </>
              ) : (
                <>
                  Where seafood, space <br className="hidden sm:block" />
                  and <span className="font-normal italic">experiences</span> meet
                </>
              )}
            </motion.h1>
          </motion.div>

          {/* SCENE 1 CONTENT */}
          <motion.div
            style={{
              opacity: s1Opacity,
              y: s1Y,
              display: activeScene === 0 || activeScene === 1 ? 'flex' : 'none',
            }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Left side: Heading */}
            <div className="absolute top-[35%] left-6 max-w-[85%] -translate-y-1/2 text-left select-none sm:top-1/2 sm:left-12 sm:max-w-lg md:left-20 md:max-w-xl lg:left-24">
              <span className="mb-4 block font-sans text-[10px] tracking-[0.3em] text-white/50 uppercase sm:text-xs">
                {lang === 'vi' ? 'Thực Đơn Cá Nhân' : 'Individual Menu'}
              </span>
              <h2 className="font-serif text-3xl leading-[1.15] font-light tracking-wide text-white uppercase sm:text-4xl lg:text-5xl">
                {lang === 'vi' ? (
                  <>
                    Bếp Ngọc Sương <br />
                    <span className="font-normal text-white/95 italic">Cao Cấp</span>
                  </>
                ) : (
                  <>
                    Ngoc Suong <br />
                    <span className="font-normal text-white/95 italic">Fine Dining</span>
                  </>
                )}
              </h2>
            </div>

            {/* Right side: Description */}
            <div className="absolute right-6 bottom-12 max-w-[85%] text-right select-none sm:right-12 sm:bottom-16 sm:max-w-xs md:right-20 md:bottom-20 md:max-w-sm lg:right-24">
              <p className="font-sans text-xs leading-relaxed font-normal text-white sm:text-sm">
                {lang === 'vi'
                  ? 'Những món ăn đặc sắc được tuyển chọn từ bếp Ngọc Sương, kết hợp kỹ thuật chế biến tinh tế cùng phong cách trình bày hiện đại.'
                  : 'Signature dishes curated from Ngoc Suong, combining refined culinary techniques with modern presentation.'}
              </p>
            </div>
          </motion.div>

          {/* SCENE 2 CONTENT */}
          <motion.div
            style={{
              opacity: s2Opacity,
              y: s2Y,
              display: activeScene === 1 || activeScene === 2 ? 'flex' : 'none',
            }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Left side: Heading */}
            <div className="absolute top-[35%] left-6 max-w-[85%] -translate-y-1/2 text-left select-none sm:top-1/2 sm:left-12 sm:max-w-lg md:left-20 md:max-w-xl lg:left-24">
              <span className="mb-4 block font-sans text-[10px] tracking-[0.3em] text-white/50 uppercase sm:text-xs">
                {lang === 'vi' ? 'Tinh Hoa Từ Biển Cả' : 'Essence of the Sea'}
              </span>
              <h2 className="font-serif text-3xl leading-[1.15] font-light tracking-wide text-white uppercase sm:text-4xl lg:text-5xl">
                {lang === 'vi' ? (
                  <>
                    Nguồn Hải Sản <br />
                    <span className="font-normal text-white/95 italic">Tươi Sống</span>
                  </>
                ) : (
                  <>
                    Fresh Live <br />
                    <span className="font-normal text-white/95 italic">Seafood</span>
                  </>
                )}
              </h2>
            </div>

            {/* Right side: Description */}
            <div className="absolute right-6 bottom-12 max-w-[85%] text-right select-none sm:right-12 sm:bottom-16 sm:max-w-xs md:right-20 md:bottom-20 md:max-w-sm lg:right-24">
              <p className="font-sans text-xs leading-relaxed font-normal text-white sm:text-sm">
                {lang === 'vi'
                  ? 'Hải sản cao cấp được tuyển chọn mỗi ngày, từ những loại hải sản quý hiếm đến các đặc sản theo mùa với chất lượng vượt trội.'
                  : 'Premium seafood selected daily, from rare delicacies to seasonal specialties of exceptional quality.'}
              </p>
            </div>
          </motion.div>

          {/* SCENE 3 CONTENT */}
          <motion.div
            style={{
              opacity: s3Opacity,
              y: s3Y,
              display: activeScene === 2 || activeScene === 3 ? 'flex' : 'none',
            }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Left side: Heading */}
            <div className="absolute top-[35%] left-6 max-w-[85%] -translate-y-1/2 text-left select-none sm:top-1/2 sm:left-12 sm:max-w-lg md:left-20 md:max-w-xl lg:left-24">
              <span className="mb-4 block font-sans text-[10px] tracking-[0.3em] text-white/50 uppercase sm:text-xs">
                {lang === 'vi' ? 'Cảm Hứng Từ Bến Du Thuyền' : 'Yacht Harbour Inspiration'}
              </span>
              <h2 className="font-serif text-3xl leading-[1.15] font-light tracking-wide text-white uppercase sm:text-4xl lg:text-5xl">
                {lang === 'vi' ? (
                  <>
                    Du Thuyền <br />
                    <span className="font-normal text-white/95 italic">Cao Cấp</span>
                  </>
                ) : (
                  <>
                    Premium <br />
                    <span className="font-normal text-white/95 italic">Yachting</span>
                  </>
                )}
              </h2>
            </div>

            {/* Right side: Description */}
            <div className="absolute right-6 bottom-12 max-w-[85%] text-right select-none sm:right-12 sm:bottom-16 sm:max-w-xs md:right-20 md:bottom-20 md:max-w-sm lg:right-24">
              <p className="font-sans text-xs leading-relaxed font-normal text-white sm:text-sm">
                {lang === 'vi'
                  ? 'Không gian lấy cảm hứng từ những du thuyền sang trọng với chất liệu gỗ, da và âm nhạc Latin hiện đại, tạo nên trải nghiệm khác biệt.'
                  : 'A space inspired by luxury yachts, featuring rich wood, leather, and modern Latin music for a distinctive experience.'}
              </p>
            </div>
          </motion.div>

          {/* SCENE 4 CONTENT */}
          <motion.div
            style={{
              opacity: s4Opacity,
              y: s4Y,
              display: activeScene === 3 || activeScene === 4 ? 'flex' : 'none',
            }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Left side: Heading */}
            <div className="absolute top-[35%] left-6 max-w-[85%] -translate-y-1/2 text-left select-none sm:top-1/2 sm:left-12 sm:max-w-lg md:left-20 md:max-w-xl lg:left-24">
              <span className="mb-4 block font-sans text-[10px] tracking-[0.3em] text-white/50 uppercase sm:text-xs">
                {lang === 'vi' ? 'Riêng Tư Và Đẳng Cấp' : 'Privacy and Prestige'}
              </span>
              <h2 className="font-serif text-3xl leading-[1.15] font-light tracking-wide text-white uppercase sm:text-4xl lg:text-5xl">
                {lang === 'vi' ? (
                  <>
                    Vị Trí <br />
                    <span className="font-normal text-white/95 italic">Đắc Địa</span>
                  </>
                ) : (
                  <>
                    Prime <br />
                    <span className="font-normal text-white/95 italic">Location</span>
                  </>
                )}
              </h2>
            </div>

            {/* Right side: Description */}
            <div className="absolute right-6 bottom-12 max-w-[85%] text-right select-none sm:right-12 sm:bottom-16 sm:max-w-xs md:right-20 md:bottom-20 md:max-w-sm lg:right-24">
              <p className="font-sans text-xs leading-relaxed font-normal text-white sm:text-sm">
                {lang === 'vi'
                  ? 'Là điểm đến quen thuộc của doanh nhân, nghệ sĩ và các vị khách đặc biệt với lối đi riêng cùng khu vực VIP kín đáo.'
                  : 'A favored destination for entrepreneurs, artists, and distinguished guests, offering a private entrance and discreet VIP zones.'}
              </p>
            </div>
          </motion.div>
        </div>

        {/* ================= VERTICAL DOT PAGINATION INDICATOR ================= */}
        <div className="absolute top-1/2 right-8 z-30 flex -translate-y-1/2 flex-col gap-6 select-none sm:right-12">
          {Array.from({ length: 5 }).map((_, idx) => {
            const isActive = activeScene === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  if (containerRef.current) {
                    const container = containerRef.current;
                    const targetScroll =
                      (idx / 4) * (container.scrollHeight - window.innerHeight);
                    window.scrollTo({
                      top: container.offsetTop + targetScroll,
                      behavior: 'smooth',
                    });
                  }
                }}
                className="group flex cursor-none items-center justify-end gap-4 focus:outline-none"
              >
                {/* Dot Label (slide open on active/hover) */}
                <span
                  className={`pointer-events-none font-sans text-[9px] tracking-[0.25em] uppercase transition-all duration-300 ${isActive ? 'translate-x-0 font-medium text-white opacity-100' : 'translate-x-2 text-white/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'}`}
                >
                  {idx === 0 
                    ? (lang === 'vi' ? 'Giới thiệu' : 'Intro') 
                    : (lang === 'vi' ? `Cảnh ${idx}` : `Scene ${idx}`)}
                </span>

                {/* Dot pill */}
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${isActive ? 'w-6 bg-white' : 'w-2 bg-white/20 group-hover:bg-white/40'}`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
