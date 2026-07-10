import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

const getTopDishes = (lang) => [
  {
    id: 1,
    name: lang === 'vi' ? 'Tôm Hùm Boston Nướng' : 'Grilled Boston Lobster',
    desc: lang === 'vi' ? 'Bơ tỏi, chanh nướng, thảo mộc biển' : 'Garlic butter, grilled lemon, sea herbs',
    image: '/images/homepage/food_1.webp',
    tag: lang === 'vi' ? 'Món Đặc Sắc' : 'Signature',
  },
  {
    id: 2,
    name: lang === 'vi' ? 'Hàu Tươi Tuyển Chọn' : 'Selected Fresh Oysters',
    desc: lang === 'vi' ? 'Sốt mignonette, trân châu chanh, muối biển' : 'Mignonette sauce, lemon pearls, sea salt',
    image: '/images/homepage/food_2.jpg',
    tag: lang === 'vi' ? 'Quầy Hàu Sống' : 'Oyster Bar',
  },
  {
    id: 3,
    name: lang === 'vi' ? 'Sò Điệp Áp Chảo' : 'Pan-Seared Scallops',
    desc: lang === 'vi' ? 'Súp lơ nghiền, dầu nấm truffle, rau mầm' : 'Cauliflower purée, truffle oil, microgreens',
    image: '/images/homepage/food_3.jpg',
    tag: lang === 'vi' ? 'Gợi Ý Từ Đầu Bếp' : 'Chef\'s Recommendation',
  },
  {
    id: 4,
    name: lang === 'vi' ? 'Trải Nghiệm Cua Hoàng Đế' : 'King Crab Experience',
    desc: lang === 'vi' ? 'Sốt bơ nâu, rau củ theo mùa' : 'Brown butter sauce, seasonal vegetables',
    image: '/images/homepage/food_4.avif',
    tag: lang === 'vi' ? 'Thượng Hạng' : 'Premium',
  },
  {
    id: 5,
    name: lang === 'vi' ? 'Cá Hồi Tataki' : 'Salmon Tataki',
    desc: lang === 'vi' ? 'Sốt ponzu, mousse bơ, vừng rang' : 'Ponzu sauce, avocado mousse, toasted sesame',
    image: '/images/homepage/food_5.png',
    tag: lang === 'vi' ? 'Đương Đại' : 'Contemporary',
  },
];
const getBottomDishes = (lang) => [
  {
    id: 6,
    name: lang === 'vi' ? 'Tháp Hải Sản Đặc Biệt' : 'Signature Seafood Tower',
    desc: lang === 'vi' ? 'Tôm hùm, hàu tươi, cua hoàng đế và tôm sú nướng' : 'Lobster, fresh oysters, king crab, and grilled tiger prawns',
    image: '/images/homepage/food_6.png',
    tag: lang === 'vi' ? 'Độc Quyền' : 'Exclusive',
  },
  {
    id: 7,
    name: lang === 'vi' ? 'Tôm Sú Nướng Than' : 'Tôm Sú Nướng Than',
    desc: lang === 'vi' ? 'Bơ tỏi, thảo mộc, chanh nướng' : 'Garlic butter, herbs, grilled lemon',
    image: '/images/homepage/food_7.png',
    tag: lang === 'vi' ? 'Món Nướng' : 'Grilled',
  },
  {
    id: 8,
    name: lang === 'vi' ? 'Cá Hồng Đỏ Nướng Nguyên Con' : 'Whole Grilled Red Snapper',
    desc: lang === 'vi' ? 'Thảo mộc biển, sốt cam chanh, rau củ nướng' : 'Sea herbs, citrus glaze, grilled vegetables',
    image: '/images/homepage/food_8.png',
    tag: lang === 'vi' ? 'Bếp Trưởng Gợi Ý' : 'Chef\'s Special',
  },
  {
    id: 9,
    name: lang === 'vi' ? 'Mỳ Ý Linguine Hải Sản' : 'Seafood Linguine',
    desc: lang === 'vi' ? 'Nghêu tươi, vẹm xanh, tôm sú và sốt tôm hùm' : 'Fresh clams, green mussels, tiger prawns, lobster bisque',
    image: '/images/homepage/food_9.png',
    tag: lang === 'vi' ? 'Mỳ Ý' : 'Pasta',
  },
  {
    id: 10,
    name: lang === 'vi' ? 'Mực Nướng Than Hoa' : 'Charcoal-Grilled Squid',
    desc: lang === 'vi' ? 'Dầu chanh, ớt bột xông khói, rau biển' : 'Lemon oil, smoked paprika, sea greens',
    image: '/images/homepage/food_10.png',
    tag: lang === 'vi' ? 'Món Đặc Sắc' : 'Signature',
  },
];

export default function MenuShowcase() {
  const { lang } = useLanguage();
  const topDishes = getTopDishes(lang);
  const bottomDishes = getBottomDishes(lang);

  const maskStyle = {
    WebkitMaskImage:
      'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
    maskImage:
      'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
  };

  const duplicatedTopDishes = [...topDishes, ...topDishes];
  const duplicatedBottomDishes = [...bottomDishes, ...bottomDishes];

  return (
    <section className="relative w-full overflow-hidden border-t border-white/5 bg-[#111111] py-24 sm:py-32 md:py-40">
      {/* Header with Stagger Reveal Animation */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
          },
        }}
        className="mx-auto mb-8 max-w-4xl px-6 text-center md:mb-12"
      >
        <motion.span
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          className="mb-4 block text-xs tracking-[0.3em] text-[#888888] uppercase"
        >
          {lang === 'vi' ? 'Tuyển Chọn Đặc Sắc' : 'Signature Curation'}
        </motion.span>
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
          }}
          className="font-serif text-3xl leading-tight font-light text-white sm:text-5xl"
        >
          {lang === 'vi' ? (
            <>
              Tinh Hoa <span className="font-normal italic">Ẩm Thực Đại Dương</span>
            </>
          ) : (
            <>
              Essence of <span className="font-normal italic">Oceanic Gastronomy</span>
            </>
          )}
        </motion.h2>
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 15 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
          }}
          className="mx-auto mt-4 max-w-xl font-sans text-xs leading-relaxed tracking-wide text-[#AAAAAA] sm:text-sm sm:mt-6"
        >
          {lang === 'vi'
            ? 'Hành trình ẩm thực tuyển chọn, mở ra những hương vị nguyên bản từ đại dương sâu thẳm. Mỗi món ăn là sự kết hợp nghệ thuật giữa độ tươi sống tinh khiết và phong cách ẩm thực đương đại, mang bạn đến gần hơn với bản sắc thực sự của biển khơi.'
            : 'A curated culinary journey unveiling authentic flavors from the deep ocean. Each dish is an artistic blend of pristine freshness and contemporary culinary styles, bringing you closer to the true essence of the sea.'}
        </motion.p>
      </motion.div>

      {/* Floating Ocean Water Effect Wrapper (Subtle 5px vertical float) */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: 'easeInOut',
        }}
        className="relative w-full will-change-transform"
      >
        {/* Double Row Marquee Container with central absolute CTA button */}
        <div className="relative flex w-full flex-col gap-6 py-2 md:gap-8">
          {/* Gallery Top: Right to Left (Slow) */}
          <div className="w-full overflow-hidden" style={maskStyle}>
            <div className="animate-marquee-left flex w-max cursor-pointer will-change-transform hover:[animation-play-state:paused]">
              {duplicatedTopDishes.map((dish, index) => (
                <div key={`top-${dish.id}-${index}`} className="pr-6 md:pr-8">
                  <div className="group relative aspect-[3/4] w-[220px] overflow-hidden border border-white/10 bg-white/5 sm:w-[280px]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      decoding="async"
                      className="h-full w-full object-cover filter transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Luxury details overlay */}
                    <div className="absolute inset-0 z-10 flex flex-col justify-end bg-black/60 p-6 opacity-0 backdrop-blur-[3px] transition-opacity duration-300 group-hover:opacity-100">
                      <span className="mb-2 block font-sans text-[9px] tracking-widest text-[#888888] uppercase">
                        {dish.tag}
                      </span>
                      <h3 className="mb-2 font-serif text-lg font-light text-white">
                        {dish.name}
                      </h3>
                      <p className="text-xs leading-relaxed font-light text-[#AAAAAA]">
                        {dish.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery Bottom: Left to Right (Faster) */}
          <div className="w-full overflow-hidden" style={maskStyle}>
            <div className="animate-marquee-right flex w-max cursor-pointer will-change-transform hover:[animation-play-state:paused]">
              {duplicatedBottomDishes.map((dish, index) => (
                <div
                  key={`bottom-${dish.id}-${index}`}
                  className="pr-6 md:pr-8"
                >
                  <div className="group relative aspect-[3/4] w-[220px] overflow-hidden border border-white/10 bg-white/5 sm:w-[280px]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      decoding="async"
                      className="h-full w-full object-cover filter transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Luxury details overlay */}
                    <div className="absolute inset-0 z-10 flex flex-col justify-end bg-black/60 p-6 opacity-0 backdrop-blur-[3px] transition-opacity duration-300 group-hover:opacity-100">
                      <span className="mb-2 block font-sans text-[9px] tracking-widest text-[#888888] uppercase">
                        {dish.tag}
                      </span>
                      <h3 className="mb-2 font-serif text-lg font-light text-white">
                        {dish.name}
                      </h3>
                      <p className="text-xs leading-relaxed font-light text-[#AAAAAA]">
                        {dish.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Central Luxury Explore Menu Button */}
          <div className="absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
            <motion.a
              href="#menu"
              whileHover="hover"
              initial="initial"
              className="flex items-center gap-3 border border-white/20 bg-white/5 px-8 py-4 text-xs tracking-[0.3em] text-white uppercase shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              <span>{lang === 'vi' ? 'Khám Phá Thực Đơn' : 'Explore the Menu'}</span>
              <motion.span
                variants={{
                  initial: { x: 0 },
                  hover: { x: 5 },
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <FiArrowRight className="text-sm" />
              </motion.span>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
