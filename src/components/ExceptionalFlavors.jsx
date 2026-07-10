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
      staggerChildren: 0.15,
    },
  },
};

const featuredDishes = [
  {
    id: 'oysters',
    image: '/images/homepage/food_2.jpg',
    name: {
      en: 'Freshly Shucked Oysters',
      vi: 'Hàu Tươi Khai Vị',
    },
    price: '380,000 VND',
    tag: {
      en: 'Raw Bar',
      vi: 'Tươi Sống',
    },
  },
  {
    id: 'scallops',
    image: '/images/homepage/food_3.jpg',
    name: {
      en: 'Seared Hokkaido Scallops',
      vi: 'Sò Điệp Nhật Bản Áp Chảo',
    },
    price: '520,000 VND',
    tag: {
      en: "Chef's Choice",
      vi: 'Bếp Trưởng Gợi Ý',
    },
  },
  {
    id: 'lobster',
    image: '/images/homepage/food_1.webp',
    name: {
      en: 'Cognac-Flambéed Lobster',
      vi: 'Tôm Hùm Đốt Rượu Cognac',
    },
    price: '1,950,000 VND',
    tag: {
      en: 'Signature Flambé',
      vi: 'Món Độc Bản',
    },
  },
  {
    id: 'squid',
    image: '/images/homepage/food_10.png',
    name: {
      en: 'Charcoal-Grilled Reef Squid',
      vi: 'Mực Lá Nướng Than Hoa',
    },
    price: '480,000 VND',
    tag: {
      en: 'Riverside Classic',
      vi: 'Đặc Sản Bên Sông',
    },
  },
];

function DishCard({ dish, lang }) {
  return (
    <motion.div variants={fadeUpVariants} className="group flex flex-col items-center w-full">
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
      <span className="mt-4 text-center font-serif text-[11px] font-light tracking-widest text-white/80 sm:text-xs md:text-sm">
        {dish.name[lang]}
      </span>
    </motion.div>
  );
}

export default function ExceptionalFlavors({ lang }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 bg-[#111111] pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-16 md:pb-20 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-20">
          {/* Left Column: Text Content */}
          <div className="flex flex-col justify-center pt-8 lg:sticky lg:top-[30vh] lg:col-span-5 lg:self-start lg:pt-0">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
              className="flex flex-col"
            >
              <motion.span
                variants={fadeUpVariants}
                className="mb-3 block font-sans text-[10px] tracking-[0.3em] text-white/50 uppercase sm:text-xs"
              >
                {lang === 'vi' ? 'THỰC ĐƠN' : 'THE MENU'}
              </motion.span>
              <motion.div
                variants={fadeUpVariants}
                className="mb-8 h-[1px] w-12 bg-white/20"
              />
              <motion.h2
                variants={fadeUpVariants}
                className="mb-6 font-serif text-3xl leading-tight font-light tracking-wide text-white sm:text-4xl md:text-5xl"
              >
                {lang === 'vi' ? 'Hương Vị Đặc Sắc' : 'Exceptional Flavors'}
              </motion.h2>
              <motion.p
                variants={fadeUpVariants}
                className="max-w-md font-sans text-xs leading-relaxed font-light text-white/50 sm:text-sm md:text-base"
              >
                {lang === 'vi'
                  ? 'Mỗi món ăn đều bắt đầu từ nguồn hải sản tuyển chọn kỹ lưỡng và các nguyên liệu tươi sạch nhất theo mùa. Dưới sự dẫn dắt của các kỹ nghệ ẩm thực tinh tế cùng niềm đam mê sự hoàn hảo, thực đơn của chúng tôi được chế tác để tôn vinh hương vị tự nhiên thuần khiết nhất từ đại dương.'
                  : 'Every dish begins with carefully selected seafood and the freshest seasonal ingredients. Guided by refined culinary techniques and a passion for excellence, our menu is crafted to celebrate the natural flavors of the ocean.'}
              </motion.p>
            </motion.div>
          </div>

          {/* Right Column: Staggered Image Grid */}
          <div className="grid grid-cols-2 gap-6 sm:gap-10 lg:col-span-7">
            {/* Column 1 - Left column offset downwards */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
              className="flex flex-col gap-12 pt-12 sm:gap-16 sm:pt-20 lg:pt-28"
            >
              <DishCard dish={featuredDishes[0]} lang={lang} />
              <DishCard dish={featuredDishes[2]} lang={lang} />
            </motion.div>

            {/* Column 2 - Right column starting high */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
              className="flex flex-col gap-12 pt-0 sm:gap-16"
            >
              <DishCard dish={featuredDishes[1]} lang={lang} />
              <DishCard dish={featuredDishes[3]} lang={lang} />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
