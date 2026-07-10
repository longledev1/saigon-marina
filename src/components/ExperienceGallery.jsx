import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function ExperienceGallery() {
  const { lang } = useLanguage();
  const headingLines =
    lang === 'vi' ? ['KHOẢNH KHẮC', 'BÊN SÔNG'] : ['RIVERSIDE', 'MOMENTS'];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const bgVariants = {
    hidden: { scale: 1.1 },
    visible: {
      scale: 1,
      transition: {
        duration: 2.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const eyebrowVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.1,
      },
    },
  };

  const lineVariants = (index) => ({
    hidden: { y: '115%' },
    visible: {
      y: 0,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.25 + index * 0.15,
      },
    },
  });

  const descVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.8,
      },
    },
  };

  const ctaVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.95,
      },
    },
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      className="relative flex h-screen w-full flex-col justify-between overflow-hidden border-t border-white/5 bg-[#0D0D0D] p-8 sm:p-16 md:p-24"
    >
      {/* Background Fullscreen Image with Ken Burns Zoom Effect */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <motion.div
          variants={bgVariants}
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/homepage/saigon_marina.png')",
          }}
        />
      </div>

      {/* Cinematic dark vignettes and overlays */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-black/15" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0D0D0D]/65 via-[#0D0D0D]/10 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#0D0D0D]/30 via-transparent to-transparent" />

      {/* Top Left: Eyebrow + Heading Group */}
      <div className="relative z-20 flex max-w-5xl flex-col items-start">
        {/* Eyebrow */}
        <motion.span
          variants={eyebrowVariants}
          className="mb-3 font-sans text-[10px] font-medium tracking-[0.3em] text-white/80 uppercase sm:mb-4 sm:text-xs md:mb-5"
        >
          {lang === 'vi' ? 'THƯ VIỆN ẢNH' : 'IMAGE GALLERY'}
        </motion.span>

        {/* Heading */}
        <h2 className="xl:text-0xl font-sans text-4xl leading-[0.88] font-medium tracking-normal text-white uppercase select-none sm:text-6xl md:text-7xl lg:text-8xl">
          {headingLines.map((line, index) => (
            <div key={index} className="-my-1 overflow-hidden py-1">
              <motion.div
                variants={lineVariants(index)}
                className="origin-bottom"
              >
                {line}
              </motion.div>
            </div>
          ))}
        </h2>
      </div>

      {/* Bottom Right Column: Description & CTA */}
      <div className="relative z-20 mt-auto flex w-full justify-end">
        <div className="flex w-full flex-col items-start gap-6 text-left sm:max-w-xs md:max-w-sm lg:mb-3">
          <motion.p
            variants={descVariants}
            className="font-sans text-xs leading-relaxed font-light text-white/70 sm:text-sm"
          >
            {lang === 'vi'
              ? 'Từ các sáng tạo hải sản tươi sống đến bữa tối lãng mạn bên sông, cùng khám phá những khoảnh khắc đặc sắc định nghĩa trải nghiệm tại Saigon Marina.'
              : 'From fresh live seafood creations to romantic dinners by the river, explore the signature moments that define the Saigon Marina experience.'}
          </motion.p>

          <motion.div variants={ctaVariants} className="pt-2">
            <a
              href="/gallery"
              className="group inline-flex items-center gap-4 font-sans text-xs font-medium tracking-[0.2em] text-white uppercase transition-all duration-300 hover:text-white/80 sm:text-sm"
            >
              <span>
                {lang === 'vi' ? 'KHÁM PHÁ THƯ VIỆN' : 'EXPLORE GALLERY'}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white/90">
                <FiArrowRight className="h-4 w-4 text-black transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
