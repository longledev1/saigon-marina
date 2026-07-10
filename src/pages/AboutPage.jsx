import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function AboutPage() {
  const { lang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto"
    >
      <div className="mb-12">
        <Link to="/" className="text-xs uppercase tracking-widest text-[#888888] hover:text-white transition-colors flex items-center gap-2">
          <FiArrowLeft /> {lang === 'vi' ? 'Quay lại Trang chủ' : 'Back to Home'}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
        <div className="md:col-span-6 flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.25em] text-[#888888] mb-4 block">
            {lang === 'vi' ? 'Triết lý của Chúng tôi' : 'Our Philosophy'}
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-light leading-tight mb-8">
            {lang === 'vi' ? 'Sự giản đơn là đỉnh cao của sự xa xỉ.' : 'Simplicity is the ultimate luxury.'}
          </h1>
          <p className="text-sm text-[#AAAAAA] leading-relaxed mb-6 font-light">
            {lang === 'vi'
              ? 'Tại Saigon Marina, chúng tôi tin rằng không gian nên được định hình bởi những gì vắng bóng hơn là những gì hiện hữu. Bằng cách tập trung vào ánh sáng, thể tích và kết cấu thô sơ, chúng tôi tạo nên những cấu trúc thở và kết nối sâu sắc với các yếu tố tự nhiên xung quanh.'
              : 'At Saigon Marina, we believe that space should be defined by what is absent rather than what is present. By focusing on light, volume, and raw textures, we create structures that breathe and connect deeply with the surrounding natural elements.'}
          </p>
          <p className="text-sm text-[#AAAAAA] leading-relaxed mb-8 font-light">
            {lang === 'vi'
              ? 'Phương pháp tiếp cận kiến trúc của chúng tôi làm cầu nối chuyển tiếp giữa đất liền và mặt nước, cho phép các khối bê tông xuất hiện như những phần mở rộng tự nhiên của các cồn cát ven biển.'
              : 'Our architectural approach bridges the transition between land and water, allowing concrete modules to appear as natural extensions of the coastal dunes.'}
          </p>
        </div>

        <div className="md:col-span-6 aspect-[4/5] bg-white/5 overflow-hidden relative card">
          <div 
            className="absolute inset-0 bg-cover bg-center filter grayscale contrast-110 hover:scale-105 transition-transform duration-700" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071')" }}
          ></div>
        </div>
      </div>
    </motion.div>
  );
}
