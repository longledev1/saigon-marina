import { motion } from 'framer-motion';

export default function MenuBanner({ lang }) {
  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black select-none">
      {/* Background Image with elegant fade and zoom-out effect */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.75 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/menupage/bg_menu.png')" }}
      />
      {/* Ambient gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-[#111111] z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent)] z-10" />

      {/* Content Overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 max-w-4xl mx-auto px-6 text-center"
      >
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-wide text-white mb-4">
          From Ocean to Table
        </h1>
        <p className="text-xs sm:text-sm md:text-base font-light tracking-wide text-white/70 max-w-xl mx-auto leading-relaxed">
          {lang === 'vi'
            ? 'Thưởng thức những hương vị hải sản tươi ngon nhất cùng các món đặc sản tinh tuyển, được chế biến từ nguồn nguyên liệu trọn vẹn và nghệ thuật ẩm thực đỉnh cao.'
            : 'Savor the finest seafood and signature specialties, prepared with fresh ingredients and exceptional culinary craftsmanship.'}
        </p>
      </motion.div>
    </div>
  );
}
