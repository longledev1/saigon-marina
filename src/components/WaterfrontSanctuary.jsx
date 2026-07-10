import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function WaterfrontSanctuary() {
  const { lang } = useLanguage();
  const spaces = [
    {
      id: 'rawbar',
      title: lang === 'vi' ? 'Quầy Hải Sản Tươi Sống' : 'Raw Oyster & Sushi Bar',
      number: '01',
      description:
        lang === 'vi'
          ? 'Quầy bar uốn cong chế tác từ đá cẩm thạch trắng nguyên khối, nơi thực khách thưởng thức hàu lạnh tươi rói và sashimi hảo hạng được chế biến tại chỗ.'
          : 'A curved raw bar crafted from monolithic white marble, where guests enjoy fresh cold oysters and premium sashimi prepared on the spot.',
      image: '/images/homepage/quayhau.png',
    },
    {
      id: 'hearth',
      title: lang === 'vi' ? 'Tuyệt Tác Hải Sản' : 'Seafood Masterpieces',
      number: '02',
      description:
        lang === 'vi'
          ? 'Những món ăn được chế biến từ nguồn nguyên liệu tốt nhất, kết hợp kỹ thuật hiện đại và sự tinh tế của bếp Ngọc Sương.'
          : 'Dishes prepared from the finest ingredients, combining modern techniques with the culinary sophistication of Ngoc Suong.',
      image: '/images/homepage/tuyettac.png',
    },
    {
      id: 'winelibrary',
      title: lang === 'vi' ? 'Thư Viện Rượu Vang' : 'Wine Cellar Library',
      number: '03',
      description:
        lang === 'vi'
          ? 'Căn phòng bảo quản nhiệt độ nghiêm ngặt chứa hơn 500 dòng rượu vang lâu năm quý hiếm, với bàn nếm thử gỗ sồi cổ thụ và dịch vụ Sommelier riêng tư.'
          : 'A temperature-controlled room housing over 500 lines of rare vintage wines, featuring an ancient oak tasting table and private Sommelier service.',
      image: '/images/homepage/hamruu.png',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Motion variants for entry stagger animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative flex w-full flex-col items-center overflow-hidden border-t border-white/5 bg-[#0D0D0D] px-6 py-24 sm:px-10 sm:py-32 md:px-16 md:py-40">
      {/* Decorative ambient background light */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.01] blur-[140px]" />

      <div className="z-10 w-full max-w-[1360px]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20"
        >
          {/* Left Side: Large Photo Swap Frame (7 columns) */}
          <motion.div
            variants={itemVariants}
            className="order-1 select-none lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-white/5 bg-white/[0.02] shadow-2xl">
              {spaces.map((space, index) => {
                const isActive = activeIndex === index;
                return (
                  <motion.div
                    key={space.id}
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.05,
                    }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="absolute inset-0"
                  >
                    <img
                      src={space.image}
                      alt={space.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/15" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side: Header + Accordion (5 columns) */}
          <motion.div
            variants={itemVariants}
            className="order-2 flex flex-col justify-center lg:col-span-5"
          >
            {/* Editorial Header Section */}
            <div className="mb-10 flex flex-col items-start select-none">
              <span className="mb-3 font-sans text-[10px] font-medium tracking-[0.3em] text-white/40 uppercase sm:text-xs">
                {lang === 'vi' ? 'BẢN ĐỒ ẨM THỰC' : 'GASTRONOMIC MAP'}
              </span>
              <h2 className="mb-4 font-serif text-3xl font-light tracking-wide text-white uppercase sm:text-4xl">
                {lang === 'vi' ? 'Kiến trúc Hương vị' : 'Architecture of Flavor'}
              </h2>
              <p className="font-sans text-xs leading-relaxed font-light text-white/50 sm:text-sm">
                {lang === 'vi'
                  ? 'Saigon Marina được thiết kế như một hành trình đa giác quan kết hợp giữa không gian và ẩm thực. Khám phá ba khu vực ngồi và thưởng thức ẩm thực đặc trưng độc bản tại nhà hàng.'
                  : 'Saigon Marina is designed as a multi-sensory journey blending space and gastronomy. Discover three distinct dining areas and savor our unique signature cuisine.'}
              </p>
            </div>

            {/* Accordion Menu */}
            <div className="flex w-full flex-col border-t border-white/10">
              {spaces.map((space, index) => {
                const isActive = activeIndex === index;
                return (
                  <div key={space.id} className="border-b border-white/10">
                    {/* Accordion Button / Hover zone */}
                    <button
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => setActiveIndex(index)}
                      className="group flex w-full cursor-none items-center justify-between py-6 text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-6">
                        {/* Number */}
                        <span
                          className={`font-serif text-lg transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/20 group-hover:text-white/45'}`}
                        >
                          {space.number}
                        </span>
                        {/* Title */}
                        <h3
                          className={`font-sans text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-300 sm:text-sm ${isActive ? 'text-white' : 'text-white/35 group-hover:text-white/60'}`}
                        >
                          {space.title}
                        </h3>
                      </div>

                      {/* Active Indicator Dot */}
                      <div className="flex h-5 w-5 items-center justify-center select-none">
                        <motion.div
                          animate={{
                            scale: isActive ? 1 : 0,
                            opacity: isActive ? 1 : 0,
                          }}
                          transition={{ duration: 0.3 }}
                          className="h-1.5 w-1.5 rounded-full bg-white"
                        />
                      </div>
                    </button>

                    {/* Accordion content */}
                    <motion.div
                      initial={false}
                      animate={{
                        height: isActive ? 'auto' : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pr-6 pb-6 pl-12">
                        <p className="font-sans text-xs leading-relaxed font-light text-white/50 sm:text-sm">
                          {space.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
