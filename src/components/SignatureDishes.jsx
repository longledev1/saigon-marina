import { useRef } from 'react';
import { motion } from 'framer-motion';

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const celebratedDishes = [
  {
    id: 'lobster',
    image: '/images/homepage/food_1.webp',
    name: {
      en: 'Cognac-Flambéed Boston Lobster',
      vi: 'Tôm Hùm Boston Đốt Rượu Cognac',
    },
    price: '1,950,000 VND',
    tag: {
      en: 'Signature Flambé',
      vi: 'Món Độc Bản',
    },
  },
  {
    id: 'kingcrab',
    image: '/images/homepage/food_4.avif',
    name: {
      en: 'Oven-Roasted Alaskan King Crab',
      vi: 'Trải Nghiệm Cua Hoàng Đế Đút Lò',
    },
    price: '3,400,000 VND',
    tag: {
      en: 'Ultimate Luxury',
      vi: 'Xa Xỉ Thượng Hạng',
    },
  },
  {
    id: 'tower',
    image: '/images/homepage/food_6.png',
    name: {
      en: 'Saigon Marina Royal Seafood Tower',
      vi: 'Tháp Hải Sản Saigon Marina Hoàng Gia',
    },
    price: '4,800,000 VND',
    tag: {
      en: 'Exclusive Platter',
      vi: 'Độc Quyền Tháp',
    },
  },
  {
    id: 'scallops',
    image: '/images/homepage/food_3.jpg',
    name: {
      en: 'Pan-Seared Hokkaido Scallops',
      vi: 'Sò Điệp Nhật Bản Áp Chảo',
    },
    price: '520,000 VND',
    tag: {
      en: "Chef's Choice",
      vi: 'Bếp Trưởng Gợi Ý',
    },
  },
];

export default function SignatureDishes({ lang }) {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -100px 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 bg-[#111111] pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-16 md:pb-20 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        
        {/* Title block - Centered at the top */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto px-6 text-center mb-16 sm:mb-20 md:mb-24"
        >
          <motion.span
            variants={fadeUpVariants}
            className="mb-3 block font-sans text-[10px] tracking-[0.3em] text-white/50 uppercase sm:text-xs"
          >
            {lang === 'vi' ? 'TUYỆT TÁC ĐẶC TRƯNG' : 'SIGNATURE DISHES'}
          </motion.span>
          <motion.h2
            variants={fadeUpVariants}
            className="mb-6 font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-wide text-white leading-tight"
          >
            {lang === 'vi' ? 'Tuyệt Tác Kiến Tạo Độc Bản' : 'Our Most Celebrated Creations'}
          </motion.h2>
          <motion.p
            variants={fadeUpVariants}
            className="max-w-xl mx-auto font-sans text-xs leading-relaxed font-light text-white/50 sm:text-sm"
          >
            {lang === 'vi'
              ? 'Khám phá những sáng tạo ẩm thực biển đặc trưng của bếp trưởng, được chế tác từ nguyên liệu thượng hạng cùng kỹ nghệ vượt thời gian.'
              : "Discover our chef's signature seafood creations, crafted with premium ingredients and timeless techniques."}
          </motion.p>
        </motion.div>

        {/* Carousel Content Container - Split Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28">
          
          {/* Left Column: Navigation controls - occupying 2 columns, static, never overlaying cards */}
          <div className="hidden lg:flex lg:col-span-2 flex-col justify-end pb-[48px]">
            <div className="flex items-center gap-8">
              {/* Custom Luxury Left Arrow */}
              <button
                onClick={scrollLeft}
                className="cursor-none flex items-center justify-center py-2 focus:outline-none text-white/40 hover:text-white transition-colors duration-300 active:scale-95"
                aria-label="Previous slide"
              >
                <svg className="w-16 h-4" viewBox="0 0 60 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M60 8H2M2 8L9 1M2 8L9 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {/* Custom Luxury Right Arrow */}
              <button
                onClick={scrollRight}
                className="cursor-none flex items-center justify-center py-2 focus:outline-none text-white/40 hover:text-white transition-colors duration-300 active:scale-95"
                aria-label="Next slide"
              >
                <svg className="w-16 h-4" viewBox="0 0 60 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 8H58M58 8L51 1M58 8L51 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Right Column: Slider Container - occupying 10 columns, bleeding to the screen edge */}
          <div className="lg:col-span-10 overflow-visible relative lg:mr-[calc((100%-100vw)/2)]">
            <div
              ref={sliderRef}
              className="flex overflow-x-auto gap-6 sm:gap-8 scroll-smooth scrollbar-none py-2 select-none snap-x snap-mandatory lg:pr-[calc((100vw-100%)/2+5rem)] xl:pr-[calc((100vw-100%)/2+7rem)]"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {celebratedDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] lg:w-[calc((100%-4rem)/3.35)] snap-start group flex flex-col"
                >
                  {/* Image card wrapper */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 bg-white/5 cursor-pointer">
                    <img
                      src={dish.image}
                      alt={dish.name[lang]}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Hover Details Overlay */}
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/75 p-6 opacity-0 backdrop-blur-[2px] transition-all duration-500 ease-out group-hover:opacity-100">
                      <span className="mb-2 block font-sans text-[9px] sm:text-[10px] tracking-[0.25em] text-[#888888] uppercase">
                        {dish.tag[lang]}
                      </span>
                      <div className="w-8 h-[1px] bg-white/20 mb-3 transition-transform duration-500 scale-x-0 group-hover:scale-x-100" />
                      <span className="font-mono text-xs sm:text-sm tracking-wider text-white/90">
                        {dish.price}
                      </span>
                    </div>
                  </div>
                  {/* Details under image */}
                  <h3 className="mt-5 font-serif text-sm sm:text-base md:text-lg font-light tracking-wide text-white/90 group-hover:text-white transition-colors duration-300">
                    {dish.name[lang]}
                  </h3>
                </div>
              ))}
            </div>

            {/* Mobile Navigation Controls - visible only on small screens */}
            <div className="flex lg:hidden items-center gap-8 mt-8">
              <button
                onClick={scrollLeft}
                className="cursor-none flex items-center justify-center py-2 focus:outline-none text-white/40 hover:text-white transition-colors duration-300 active:scale-95"
                aria-label="Previous slide"
              >
                <svg className="w-16 h-4" viewBox="0 0 60 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M60 8H2M2 8L9 1M2 8L9 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={scrollRight}
                className="cursor-none flex items-center justify-center py-2 focus:outline-none text-white/40 hover:text-white transition-colors duration-300 active:scale-95"
                aria-label="Next slide"
              >
                <svg className="w-16 h-4" viewBox="0 0 60 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 8H58M58 8L51 1M58 8L51 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

          </div>

        </div>
      </div>
    </motion.section>
  );
}
