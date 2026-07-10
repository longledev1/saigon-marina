import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

const recommendedDishes = [
  {
    id: 'lobster',
    image: '/images/menupage/chef1.png',
    title: {
      vi: 'Tôm Hùm Nướng Củi Sồi',
      en: 'Grilled Lobster',
    },
    desc: {
      vi: 'Tôm hùm đá tươi từ biển Phan Thiết được nướng nguyên bản trên củi sồi, rưới sốt bơ chanh thảo mộc thơm béo và dùng kèm chanh vàng cháy cạnh.',
      en: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London.",
    },
    rating: 5,
  },
  {
    id: 'crab',
    image: '/images/menupage/chef2.png',
    title: {
      vi: 'Cua Hoàng Đế Đút Lò Bơ Tỏi',
      en: 'King Crab Thermidor',
    },
    desc: {
      vi: 'Thịt cua hoàng đế Alaska giòn ngọt, đút lò sốt kem Thermidor thảo mộc Pháp bọc phô mai Gruyère vàng óng ngậy béo.',
      en: 'Alaskan king crab legs baked with creamy herb Thermidor sauce, glazed with premium golden Gruyère cheese and served with roasted baby potatoes.',
    },
    rating: 5,
  },
  {
    id: 'wagyu',
    image: '/images/menupage/chef3.png',
    title: {
      vi: 'Bò Thăn Ngoại Wagyu Nướng Than',
      en: 'Charcoal-Grilled Wagyu Striploin',
    },
    desc: {
      vi: 'Bò Wagyu A5 thượng hạng thái dày nướng lửa than đước, giữ trọn cấu trúc vân mỡ mọng nước ngọt ngào, dùng kèm muối hột hun khói.',
      en: 'Ultra-premium A5 Wagyu striploin grilled over mangrove charcoal to seal in the rich marbled juices, served with smoked sea salt crystals.',
    },
    rating: 5,
  },
];

export default function ChefRecommend({ lang }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(
        (prevIndex) => (prevIndex + 1) % recommendedDishes.length
      );
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % recommendedDishes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? recommendedDishes.length - 1 : prevIndex - 1
    );
  };

  const currentDish = recommendedDishes[currentIndex];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -100px 0px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 overflow-hidden bg-[#111111] pt-12 pb-24 sm:pt-16 sm:pb-32 md:pt-20 md:pb-40"
    >
      {/* Centered Top Header */}
      <div className="mx-auto mb-8 w-full max-w-[1440px] px-6 text-center select-none sm:mb-10 sm:px-10 md:px-16 lg:px-20 xl:px-28">
        <span className="mb-3 block font-sans text-[10px] tracking-[0.3em] text-white/40 uppercase sm:text-xs">
          {lang === 'vi' ? 'GỢI Ý TỪ BẾP TRƯỞNG' : "CHEF'S RECOMMENDATION"}
        </span>
        <h2 className="mx-auto max-w-4xl font-serif text-3xl leading-tight font-light tracking-wide text-white uppercase sm:text-4xl lg:text-5xl">
          {lang === 'vi'
            ? 'Món Ăn Được Đích Thân Bếp Trưởng Khuyên Dùng'
            : 'A Dish Personally Recommended by Our Executive Chef'}
        </h2>
      </div>

      {/* Full-bleed Slideshow Banner */}
      <div className="relative right-1/2 left-1/2 -mr-[50vw] -ml-[50vw] h-[70vh] w-screen overflow-hidden bg-black sm:h-[80vh] lg:h-[80vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full"
          >
            {/* Slide Background Image */}
            <div className="absolute inset-0">
              <img
                src={currentDish.image}
                alt={currentDish.title[lang]}
                className="h-full w-full scale-105 object-cover transition-transform duration-[8000ms]"
              />
              {/* Dark Gradient Overlay for Maximum Legibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/45 to-black/85" />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Content Centered Overlay */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center sm:px-12">
              <div className="flex max-w-2xl flex-col items-center gap-4 sm:gap-6">
                {/* Dish Title */}
                <h3 className="font-serif text-2xl font-light tracking-wide text-white uppercase sm:text-3xl md:text-4xl">
                  {currentDish.title[lang]}
                </h3>

                {/* Description */}
                <p className="max-w-xl font-sans text-xs leading-relaxed font-light text-white/70 sm:text-sm">
                  {currentDish.desc[lang]}
                </p>

                {/* Star Rating */}
                <div className="mt-2 flex gap-1.5">
                  {Array.from({ length: currentDish.rating }).map((_, idx) => (
                    <FaStar
                      key={idx}
                      className="text-xs text-white sm:text-sm"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows Overlay */}
        <div className="pointer-events-none absolute inset-x-4 top-1/2 z-20 flex -translate-y-1/2 justify-between sm:inset-x-8 md:inset-x-12">
          <button
            onClick={prevSlide}
            className="pointer-events-auto flex cursor-none items-center justify-center p-3 text-white/40 transition-colors duration-300 hover:text-white focus:outline-none active:scale-95"
            aria-label="Previous recommendation"
          >
            <FiArrowLeft className="h-6 w-6 sm:h-8 sm:w-8" />
          </button>
          <button
            onClick={nextSlide}
            className="pointer-events-auto flex cursor-none items-center justify-center p-3 text-white/40 transition-colors duration-300 hover:text-white focus:outline-none active:scale-95"
            aria-label="Next recommendation"
          >
            <FiArrowRight className="h-6 w-6 sm:h-8 sm:w-8" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
