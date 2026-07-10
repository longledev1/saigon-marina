import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiRotateCcw, FiZoomIn, FiGlobe, FiChevronDown } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import CustomCursor from '../components/CustomCursor';

const albumImages = {
  architecture: [
    {
      src: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=1200',
      caption: {
        vi: 'Khung cảnh bến du thuyền Saigon Marina đón hoàng hôn lộng lẫy.',
        en: 'Sunset over the Saigon Marina yacht harbor.',
      },
    },
    {
      src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200',
      caption: {
        vi: 'Lối vào chính và mặt tiền sang trọng của nhà hàng Saigon Marina bên sông.',
        en: 'The grand riverside entrance of Saigon Marina.',
      },
    },
  ],
  spaces: [
    {
      src: '/images/homepage/rivia.png',
      caption: {
        vi: 'Phòng VIP Rivia - Không gian Địa Trung Hải ngập tràn ánh sáng và lộng gió sông.',
        en: 'Rivia VIP Room - Mediterranean-inspired sundrenched space by the river.',
      },
    },
    {
      src: '/images/homepage/monaco.png',
      caption: {
        vi: 'Phòng VIP Monaco - Đẳng cấp vương quyền với nội thất gỗ sồi tối và da bò thuộc.',
        en: 'Monaco VIP Room - Royal prestige with dark oak and premium leather.',
      },
    },
    {
      src: '/images/homepage/hanhlang.png',
      caption: {
        vi: 'Hành lang hướng sông - Vách kính cao kịch trần ôm trọn nhịp điệu sóng nước.',
        en: 'Riverview Corridor - Floor-to-ceiling glass wall embracing the flow of waves.',
      },
    },
  ],
  dishes: [
    {
      src: '/images/homepage/food_1.webp',
      caption: {
        vi: 'Tôm Hùm Đốt Rượu Cognac - Món ăn độc bản được chế biến trực tiếp tại bàn tiệc.',
        en: 'Cognac-Flambéed Boston Lobster - A signature table-side culinary masterpiece.',
      },
    },
    {
      src: '/images/homepage/food_2.jpg',
      caption: {
        vi: 'Hàu đá Vân Đồn tươi khai thác trong ngày, phục vụ kèm mignonette giấm vang đỏ.',
        en: 'Van Don rock oysters harvested daily, served with red wine mignonette.',
      },
    },
    {
      src: '/images/homepage/food_3.jpg',
      caption: {
        vi: 'Sò Điệp Hokkaido Áp Chảo kèm súp lơ trắng nghiền và dầu nấm truffle trắng.',
        en: 'Pan-seared Hokkaido scallops with cauliflower purée and white truffle oil.',
      },
    },
    {
      src: 'https://images.unsplash.com/photo-1594498653385-d5172b53a100?q=80&w=1200',
      caption: {
        vi: 'Hệ thống hầm rượu vang Sommelier Cellar quy tụ những dòng vang hảo hạng nhất thế giới.',
        en: "Our Sommelier's Cellar collection gathering world-class wine vintages.",
      },
    },
  ],
};

const bookVariants = {
  hidden: { 
    opacity: 0, 
    scale: 0.75,
    rotateX: 35,
    rotateY: -25,
    rotateZ: 6,
    y: 80
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    y: 0,
    transition: {
      type: "spring",
      damping: 18,
      stiffness: 50,
      mass: 1.2,
      delay: 0.15
    }
  }
};

const mobilePageVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
  },
  exit: (direction) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function GalleryPage() {
  const { lang, setLang } = useLanguage();
  const [isMobile, setIsMobile] = useState(false);
  const [currentSheet, setCurrentSheet] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [mobileDirection, setMobileDirection] = useState(1);
  const [activeImage, setActiveImage] = useState(null);
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSheets = 5;
  const maxStates = 5;
  const maxMobilePages = 9;

  const playFlipSound = () => {
    const audio = new Audio('/sounds/page-flip.mp3');
    audio.volume = 0.4;
    audio.play().catch((err) => console.log('Audio playback error:', err));
  };

  const getZIndex = (sheetIndex) => {
    if (sheetIndex < currentSheet) {
      return sheetIndex + 1;
    } else {
      return totalSheets - sheetIndex;
    }
  };

  const nextPage = () => {
    if (currentSheet < maxStates) {
      setCurrentSheet((prev) => prev + 1);
      playFlipSound();
    }
  };

  const prevPage = () => {
    if (currentSheet > 0) {
      setCurrentSheet((prev) => prev - 1);
      playFlipSound();
    }
  };

  const restartBook = () => {
    setCurrentSheet(0);
    playFlipSound();
  };

  const nextMobilePage = () => {
    if (mobilePage < maxMobilePages) {
      setMobileDirection(1);
      setMobilePage((prev) => prev + 1);
      playFlipSound();
    }
  };

  const prevMobilePage = () => {
    if (mobilePage > 0) {
      setMobileDirection(-1);
      setMobilePage((prev) => prev - 1);
      playFlipSound();
    }
  };

  const restartMobileBook = () => {
    setMobileDirection(-1);
    setMobilePage(0);
    playFlipSound();
  };

  const openZoom = (img) => {
    setActiveImage(img);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className={`relative w-full flex flex-col items-center bg-[#111111] text-[#F5F5F5] transition-all duration-300 ${
        isMobile 
          ? 'min-h-screen overflow-y-auto pt-20 pb-12 px-4 justify-between' 
          : 'h-screen overflow-hidden pt-20 pb-4 px-6 justify-between'
      }`}
    >
      <CustomCursor />

      <div className="pointer-events-none absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-sky-500/[0.015] blur-[150px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-amber-500/[0.01] blur-[150px]" />

      <Link
        to="/"
        className="absolute top-6 left-6 lg:top-8 lg:left-8 z-40 flex items-center gap-2 cursor-none text-white/40 hover:text-white transition-colors duration-300 font-sans text-[10px] tracking-[0.25em] uppercase select-none"
      >
        <span>&larr; {lang === 'vi' ? 'TRANG CHỦ' : 'HOME'}</span>
      </Link>

      <div 
        className={`absolute z-40 select-none ${
          isMobile ? 'top-6 right-6' : 'top-8 right-48'
        }`}
      >
        <div className="relative">
          <button
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="flex items-center gap-1.5 cursor-none text-xs font-light tracking-widest text-white/95 hover:text-white/60 transition-colors focus:outline-none uppercase"
          >
            <FiGlobe className="text-xs" />
            <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
            <FiChevronDown className={`text-xs transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
          </button>
          
          <AnimatePresence>
            {isLangOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-3 w-32 bg-[#111111]/90 border border-white/10 rounded-sm py-2 shadow-2xl backdrop-blur-xl z-50 flex flex-col"
              >
                <button
                  onClick={() => {
                    setLang('en');
                    setIsLangOpen(false);
                  }}
                  className={`px-4 py-2.5 text-left text-[10px] tracking-widest hover:bg-white/5 transition-colors cursor-none focus:outline-none uppercase ${lang === 'en' ? 'text-white font-normal' : 'text-white/40 font-light'}`}
                >
                  ENGLISH
                </button>
                <button
                  onClick={() => {
                    setLang('vi');
                    setIsLangOpen(false);
                  }}
                  className={`px-4 py-2.5 text-left text-[10px] tracking-widest hover:bg-white/5 transition-colors cursor-none focus:outline-none uppercase ${lang === 'vi' ? 'text-white font-normal' : 'text-white/40 font-light'}`}
                >
                  TIẾNG VIỆT
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {!isMobile && (
        <Link
          to="/"
          className="absolute top-8 right-8 z-40 flex items-center gap-1.5 cursor-none text-white/40 hover:text-white transition-colors duration-300 font-sans text-[10px] tracking-[0.25em] uppercase select-none group"
        >
          <span>{lang === 'vi' ? 'ĐỔNG LOOKBOOK' : 'CLOSE LOOKBOOK'}</span>
          <span className="text-sm font-light transition-transform duration-300 group-hover:rotate-90">&times;</span>
        </Link>
      )}

      <div className="w-full max-w-[1440px] flex flex-col items-center flex-1 justify-center z-10">
        
        {isMobile && (
          <div className="text-center mb-6 select-none">
            <span className="mb-1 block font-sans text-[10px] tracking-[0.3em] text-white/40 uppercase sm:text-xs">
              {lang === 'vi' ? 'THƯ VIỆN KÝ ỨC' : 'THE VISUAL JOURNAL'}
            </span>
            <h1 className="font-serif text-2xl font-light tracking-wide text-white uppercase leading-tight">
              {lang === 'vi' ? 'Không Gian & Trải Nghiệm' : 'Spaces & Experiences'}
            </h1>
          </div>
        )}

        {isMobile ? (
          <div className="w-full max-w-sm flex flex-col items-center justify-center py-2 select-none">
            
            <div className="w-full h-[58vh] min-h-[380px] max-h-[460px] bg-[#14161c] border border-white/10 rounded-sm shadow-2xl relative overflow-hidden flex flex-col justify-between p-6">
              <div className="absolute inset-4 border border-white/5 pointer-events-none" />
              
              <AnimatePresence mode="wait" custom={mobileDirection}>
                <motion.div
                  key={mobilePage}
                  custom={mobileDirection}
                  variants={mobilePageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full h-full flex flex-col justify-between"
                >
                  {mobilePage === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <img src="/logo/sg_marina.svg" className="w-20 h-auto mb-6 invert opacity-60" alt="Logo" />
                      <h2 className="font-serif text-xl font-light tracking-[0.25em] text-white/95 uppercase mb-2">
                        THE LOOKBOOK
                      </h2>
                      <div className="w-10 h-[1.5px] bg-[#c3a875]/60 mb-4" />
                      <p className="font-sans text-[9px] tracking-[0.3em] text-[#c3a875] uppercase mb-10">
                        SAIGON MARINA
                      </p>
                      
                      <button
                        onClick={nextMobilePage}
                        className="px-6 py-2 bg-[#c3a875]/10 border border-[#c3a875]/40 text-[9px] tracking-widest text-[#c3a875] uppercase font-light rounded-sm"
                      >
                        {lang === 'vi' ? 'MỞ LOOKBOOK' : 'OPEN LOOKBOOK'}
                      </button>
                    </div>
                  )}

                  {mobilePage === 1 && (
                    <div className="flex flex-col justify-center h-full p-2">
                      <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-3">
                        01 / INTRO
                      </span>
                      <h3 className="font-serif text-base text-white font-light uppercase tracking-widest mb-3">
                        {lang === 'vi' ? 'Bản Giao Hưởng Khơi Xa' : 'A Riverside Symphony'}
                      </h3>
                      <p className="font-sans text-[10px] leading-relaxed font-light text-white/60 mb-3">
                        {lang === 'vi'
                          ? 'Nằm dọc theo dải bờ sông Sài Gòn lộng gió, Saigon Marina là sự đan xen nghệ thuật giữa kỹ nghệ ẩm thực biển đẳng cấp và hơi thở tự do tinh tế của phong cách sống thượng lưu.'
                          : 'Nestled along the breezy shore of Saigon River, Saigon Marina represents an artistic fusion of world-class ocean gastronomy and the refined freedom of an upscale waterfront yachting lifestyle.'}
                      </p>
                      <p className="font-sans text-[10px] leading-relaxed font-light text-white/60">
                        {lang === 'vi'
                          ? 'Mỗi không gian và món ăn tại Saigon Marina đều được chế tác như một chương tuyệt phẩm nghệ thuật.'
                          : 'Each space and culinary masterpiece at Saigon Marina is crafted as a chapter of pure fine art.'}
                      </p>
                    </div>
                  )}

                  {mobilePage === 2 && (
                    <div className="flex flex-col justify-between h-full p-1">
                      <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-2">
                        02 / ARCHITECTURE
                      </span>
                      <div className="relative flex-1 flex flex-col justify-center my-2 gap-3">
                        <div 
                          onClick={() => openZoom(albumImages.architecture[0])}
                          className="w-[60%] aspect-[3/4] overflow-hidden border-[2.5px] border-[#1d212b] bg-white/5 shadow-xl"
                        >
                          <img src={albumImages.architecture[0].src} className="w-full h-full object-cover" alt="Arch 1" />
                        </div>
                        <div 
                          onClick={() => openZoom(albumImages.architecture[1])}
                          className="absolute bottom-2 right-0 w-[55%] aspect-[4/3] overflow-hidden border-[2.5px] border-[#1d212b] bg-white/5 shadow-2xl"
                        >
                          <img src={albumImages.architecture[1].src} className="w-full h-full object-cover" alt="Arch 2" />
                        </div>
                      </div>
                      <p className="font-sans text-[8px] text-white/40 italic text-right">
                        {lang === 'vi' ? 'Bến thuyền & Mặt trước đón gió' : 'The Harbor Wharfs & Wind Frontage'}
                      </p>
                    </div>
                  )}

                  {mobilePage === 3 && (
                    <div className="flex flex-col justify-center h-full p-2">
                      <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-3">
                        03 / SPACES
                      </span>
                      <h3 className="font-serif text-base text-white font-light uppercase tracking-widest mb-3">
                        {lang === 'vi' ? 'Không Gian Đặc Quyền' : 'Exclusive Dining Chambers'}
                      </h3>
                      <p className="font-sans text-[10px] leading-relaxed font-light text-white/60 mb-3">
                        {lang === 'vi'
                          ? 'Mỗi phòng tiệc VIP tại Saigon Marina kể một câu chuyện khác biệt: Cảm hứng lộng lẫy nắng Địa Trung Hải của French Riviera hay chất gỗ trầm ấm sang trọng vương quyền của vương quốc Monaco.'
                          : 'Every VIP chamber at Saigon Marina narrates a distinct maritime chapter: The sun-bathed azure inspiration of the French Riviera or the deep, warm oak prestige of Monaco superyachts.'}
                      </p>
                      <p className="font-sans text-[10px] leading-relaxed font-light text-white/60">
                        {lang === 'vi'
                          ? 'Kiến trúc giao hòa với từng làn gió tự nhiên mở ra không gian tuyệt vời cho các cuộc hội họp sang trọng.'
                          : 'Architecture marries the river waves, forming a perfect setting for important dinners.'}
                      </p>
                    </div>
                  )}

                  {mobilePage === 4 && (
                    <div className="flex flex-col justify-between h-full p-1">
                      <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-2">
                        04 / THE CHAMBERS
                      </span>
                      <div className="grid grid-cols-12 gap-2 flex-1 my-2 overflow-hidden">
                        <div 
                          onClick={() => openZoom(albumImages.spaces[0])}
                          className="col-span-7 h-full overflow-hidden border-[2px] border-[#1d212b] bg-white/5 shadow-xl"
                        >
                          <img src={albumImages.spaces[0].src} className="w-full h-full object-cover" alt="Rivia" />
                        </div>
                        <div className="col-span-5 flex flex-col gap-2 h-full">
                          <div 
                            onClick={() => openZoom(albumImages.spaces[1])}
                            className="flex-1 overflow-hidden border-[2px] border-[#1d212b] bg-white/5 shadow-md"
                          >
                            <img src={albumImages.spaces[1].src} className="w-full h-full object-cover" alt="Monaco" />
                          </div>
                          <div 
                            onClick={() => openZoom(albumImages.spaces[2])}
                            className="flex-1 overflow-hidden border-[2px] border-[#1d212b] bg-white/5 shadow-md"
                          >
                            <img src={albumImages.spaces[2].src} className="w-full h-full object-cover" alt="Corridor" />
                          </div>
                        </div>
                      </div>
                      <p className="font-sans text-[8px] text-white/40 italic text-right">
                        {lang === 'vi' ? 'Nội thất Rivia, Monaco & Hành lang sông' : 'Rivia & Monaco rooms and Riverview Corridor'}
                      </p>
                    </div>
                  )}

                  {mobilePage === 5 && (
                    <div className="flex flex-col justify-center h-full p-2">
                      <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-3">
                        05 / GASTRONOMY
                      </span>
                      <h3 className="font-serif text-base text-white font-light uppercase tracking-widest mb-3">
                        {lang === 'vi' ? 'Nghệ Thuật Mỹ Vị' : 'Gastronomic Artistry'}
                      </h3>
                      <p className="font-sans text-[10px] leading-relaxed font-light text-white/60 mb-3">
                        {lang === 'vi'
                          ? 'Nguồn hải sản tự nhiên đánh bắt trong ngày là linh hồn căn bếp. Dưới ngọn lửa than củi sồi, hương vị biển khơi được đánh thức trọn vẹn, mang lại những đĩa ẩm thực tinh mỹ nhất.'
                          : 'Fresh day-catch wild seafood is the soul of our kitchen. Over glowing oakwood fires, natural marine flavors are fully awakened, creating celebrated culinary gems.'}
                      </p>
                      <p className="font-sans text-[10px] leading-relaxed font-light text-white/60">
                        {lang === 'vi'
                          ? 'Bộ sưu tập vang hảo hạng từ hầm rượu Sommelier Cellar góp phần đẩy xúc cảm vị giác lên cao trào.'
                          : 'A handpicked vintage collection from Sommelier Cellar serves as the perfect flavor marriage.'}
                      </p>
                    </div>
                  )}

                  {mobilePage === 6 && (
                    <div className="flex flex-col justify-between h-full p-1">
                      <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-2">
                        06 / CULINARY EXHIBITION
                      </span>
                      <div className="grid grid-cols-2 gap-2 flex-1 my-2 overflow-hidden">
                        {albumImages.dishes.map((img, idx) => (
                          <div 
                            key={idx}
                            onClick={() => openZoom(img)}
                            className="w-full h-full overflow-hidden border-[2px] border-[#1d212b] bg-white/5 shadow-md rounded-sm"
                          >
                            <img src={img.src} className="w-full h-full object-cover" alt={`Dish ${idx}`} />
                          </div>
                        ))}
                      </div>
                      <p className="font-sans text-[8px] text-white/40 italic text-right">
                        {lang === 'vi' ? 'Hải sản nướng, hàu đá, sò điệp Hokkaido' : 'Grilled seafood, rock oysters, scallops'}
                      </p>
                    </div>
                  )}

                  {mobilePage === 7 && (
                    <div className="flex flex-col justify-center items-center text-center h-full p-2">
                      <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-3">
                        07 / EXPERIENCE
                      </span>
                      <h3 className="font-serif text-base text-white font-light uppercase tracking-widest mb-3">
                        {lang === 'vi' ? 'Khoảnh Khắc Giao Hòa' : 'A Shared Haven'}
                      </h3>
                      <p className="font-sans text-[10px] leading-relaxed font-light text-white/60 mb-6 max-w-xs">
                        {lang === 'vi'
                          ? 'Dưới ánh hoàng hôn lộng lẫy buông xuống trên sông, bên ly champagne sóng sánh và bữa tối thượng hạng. Saigon Marina đồng hành cùng bạn để dệt nên những khoảnh khắc tuyệt mỹ.'
                          : 'Under the golden rays of sunset kissing the river, amidst sparkling champagne and haute cuisine. Saigon Marina stands ready to accompany you in crafting your most treasured visual memories.'}
                      </p>
                      <Link
                        to="/#booking"
                        className="px-6 py-2 bg-[#c3a875] text-black text-[9px] tracking-widest uppercase font-light rounded-sm shadow-md"
                      >
                        {lang === 'vi' ? 'ĐẶT BÀN NGAY' : 'BOOK AN EXPERIENCE'}
                      </Link>
                    </div>
                  )}

                  {mobilePage === 8 && (
                    <div className="flex flex-col justify-center items-center text-center h-full p-2">
                      <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-5">
                        08 / FIN
                      </span>
                      <p className="font-serif text-xs text-white/85 italic leading-relaxed mb-3 px-2">
                        "Taste the deep blue, touch the gentle wind, embrace the royal warmth."
                      </p>
                      <div className="w-6 h-[1px] bg-white/20 mb-2" />
                      <span className="font-sans text-[7px] tracking-[0.2em] text-white/30 uppercase">
                        SAIGON MARINA - LOOKBOOK
                      </span>
                      
                      <button
                        onClick={nextMobilePage}
                        className="absolute bottom-10 px-6 py-2 bg-white/5 border border-white/20 text-[9px] tracking-widest text-white/80 uppercase font-light rounded-sm"
                      >
                        {lang === 'vi' ? 'ĐÓNG SÁCH' : 'CLOSE BOOK'}
                      </button>
                    </div>
                  )}

                  {mobilePage === 9 && (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <img src="/logo/sg_marina.svg" className="w-16 h-auto mb-6 invert opacity-45" alt="Logo" />
                      <span className="font-serif text-sm font-light tracking-[0.2em] text-white/60 uppercase mb-2">
                        SAIGON MARINA
                      </span>
                      <p className="font-sans text-[8px] tracking-[0.25em] text-white/30 uppercase mb-8">
                        THE END
                      </p>

                      <button
                        onClick={restartMobileBook}
                        className="flex items-center gap-2 px-5 py-2 bg-white/5 border border-white/10 text-[9px] tracking-widest text-white/60 uppercase font-light rounded-sm"
                      >
                        <FiRotateCcw className="text-xs" />
                        <span>{lang === 'vi' ? 'ĐỌC LẠI' : 'REOPEN LOOKBOOK'}</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-center gap-8">
              <button
                onClick={prevMobilePage}
                disabled={mobilePage === 0}
                className="flex h-8 w-8 items-center justify-center border border-white/10 text-white/40 disabled:opacity-0 disabled:pointer-events-none rounded-full"
                aria-label="Previous page"
              >
                <FiArrowLeft className="w-4 h-4" />
              </button>
              
              <div className="text-[8px] font-light tracking-[0.3em] text-white/40 uppercase">
                {mobilePage === 0 && (lang === 'vi' ? 'BÌA TRƯỚC' : 'FRONT COVER')}
                {mobilePage > 0 && mobilePage < 9 && `${lang === 'vi' ? 'TRANG' : 'PAGE'} 0${mobilePage}`}
                {mobilePage === 9 && (lang === 'vi' ? 'BÌA SAU' : 'BACK COVER')}
              </div>

              <button
                onClick={nextMobilePage}
                disabled={mobilePage === 9}
                className="flex h-8 w-8 items-center justify-center border border-white/10 text-white/40 disabled:opacity-0 disabled:pointer-events-none rounded-full"
                aria-label="Next page"
              >
                <FiArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        ) : (
          <motion.div 
            variants={bookVariants}
            initial="hidden"
            animate="visible"
            style={{ transformStyle: 'preserve-3d' }}
            className="relative flex flex-col items-center w-full max-w-[1200px] justify-center py-2 select-none lg:-mt-8"
          >
            
            <motion.div 
              className="relative w-[124vh] max-w-[1120px] h-[78vh] max-h-[700px] flex items-center justify-center"
              style={{ perspective: '1600px', transformStyle: 'preserve-3d' }}
              animate={{ 
                x: currentSheet === 0 ? '-25%' : (currentSheet === totalSheets ? '25%' : '0%') 
              }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            >
              <div 
                className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[30px] z-30 pointer-events-none transition-opacity duration-500"
                style={{
                  opacity: currentSheet > 0 && currentSheet < totalSheets ? 0.35 : 0,
                  background: 'linear-gradient(to right, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.4) 100%)'
                }}
              />

              <motion.div
                className="absolute top-0 right-0 w-1/2 h-full origin-left"
                style={{ transformStyle: 'preserve-3d', zIndex: getZIndex(0) }}
                animate={{ rotateY: currentSheet >= 1 ? -180 : 0 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              >
                <div 
                  className="absolute inset-0 bg-[#181a20] border border-white/10 rounded-r-md flex flex-col items-center justify-center p-8 lg:p-10 text-center shadow-2xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <img src="/logo/sg_marina.svg" className="w-24 h-auto mb-6 invert opacity-60" alt="Logo" />
                  <h2 className="font-serif text-xl sm:text-2xl font-light tracking-[0.25em] text-white/95 uppercase mb-3">
                    THE LOOKBOOK
                  </h2>
                  <div className="w-12 h-[1.5px] bg-[#c3a875]/60 mb-5" />
                  <p className="font-sans text-[9px] tracking-[0.3em] text-[#c3a875] uppercase">
                    SAIGON MARINA
                  </p>
                  
                  <button
                    onClick={nextPage}
                    className="absolute bottom-10 px-6 py-2 bg-[#c3a875]/10 hover:bg-[#c3a875]/20 border border-[#c3a875]/40 hover:border-[#c3a875] text-[9px] tracking-widest text-[#c3a875] hover:text-white uppercase transition-all duration-300 font-light rounded-sm cursor-none"
                  >
                    {lang === 'vi' ? 'MỞ LOOKBOOK' : 'OPEN LOOKBOOK'}
                  </button>
                </div>

                <div 
                  className="absolute inset-0 bg-[#14161c] border border-white/10 rounded-l-md p-8 lg:p-10 flex flex-col justify-center shadow-2xl overflow-hidden"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-3">
                    01 / INTRO
                  </span>
                  <h3 className="font-serif text-base sm:text-lg text-white font-light uppercase tracking-widest mb-3.5">
                    {lang === 'vi' ? 'Bản Giao Hưởng Khơi Xa' : 'A Riverside Symphony'}
                  </h3>
                  <p className="font-sans text-[10px] sm:text-[11px] leading-relaxed font-light text-white/60 mb-3.5">
                    {lang === 'vi'
                      ? 'Nằm dọc theo dải bờ sông Sài Gòn lộng gió, Saigon Marina là sự đan xen nghệ thuật giữa kỹ nghệ ẩm thực biển đẳng cấp và hơi thở tự do tinh tế của phong cách sống thượng lưu bên bến du thuyền.'
                      : 'Nestled along the breezy shore of Saigon River, Saigon Marina represents an artistic fusion of world-class ocean gastronomy and the refined freedom of an upscale waterfront yachting lifestyle.'}
                  </p>
                  <p className="font-sans text-[10px] sm:text-[11px] leading-relaxed font-light text-white/60">
                    {lang === 'vi'
                      ? 'Cuốn sách Visual Lookbook này tái hiện lại từng không gian kiến trúc độc bản cùng những tuyệt tác ẩm thực tinh tuyển được thực hiện bởi đội ngũ đầu bếp nghệ nhân giàu đam mê của chúng tôi.'
                      : 'This Visual Lookbook recreates our exclusive architectural spaces and celebrated culinary masterpieces curated by our passionate team of artisan chefs.'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-0 right-0 w-1/2 h-full origin-left"
                style={{ transformStyle: 'preserve-3d', zIndex: getZIndex(1) }}
                animate={{ rotateY: currentSheet >= 2 ? -180 : 0 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              >
                <div 
                  className="absolute inset-0 bg-[#14161c] border border-white/10 rounded-r-md p-8 lg:p-10 flex flex-col justify-between shadow-2xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase block text-right">
                    02 / ARCHITECTURE
                  </span>

                  <div className="relative flex flex-col justify-center flex-1 my-3">
                    <div 
                      onClick={() => openZoom(albumImages.architecture[0])}
                      className="group relative w-[55%] aspect-[3/4] overflow-hidden border-[3px] border-[#1d212b] bg-white/5 shadow-xl cursor-pointer"
                    >
                      <img src={albumImages.architecture[0].src} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" alt="Arch 1" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                        <FiZoomIn className="text-white/60 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                    <div 
                      onClick={() => openZoom(albumImages.architecture[1])}
                      className="group absolute bottom-2 right-0 w-[50%] aspect-[4/3] overflow-hidden border-[3px] border-[#1d212b] bg-white/5 shadow-2xl cursor-pointer"
                    >
                      <img src={albumImages.architecture[1].src} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" alt="Arch 2" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                        <FiZoomIn className="text-white/60 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                  </div>

                  <p className="font-sans text-[8px] sm:text-[9px] text-white/40 italic leading-relaxed text-right">
                    {lang === 'vi' ? 'Bến đỗ du thuyền & Mặt tiền đón gió' : 'The Harbor Yacht Wharf & Wind-embracing Façade'}
                  </p>
                </div>

                <div 
                  className="absolute inset-0 bg-[#14161c] border border-white/10 rounded-l-md p-8 lg:p-10 flex flex-col justify-center shadow-2xl"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-3">
                    03 / SPACES
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-white font-light uppercase tracking-widest mb-3.5">
                    {lang === 'vi' ? 'Không Gian Đặc Quyền' : 'Exclusive Dining Chambers'}
                  </h3>
                  <p className="font-sans text-[10px] sm:text-[11px] leading-relaxed font-light text-white/60 mb-3.5">
                    {lang === 'vi'
                      ? 'Mỗi phòng tiệc VIP tại Saigon Marina kể một chương truyện riêng biệt. Từ cảm hứng lam ngọc ngập nắng của French Riviera cho đến sự uy quyền trầm ấm của cabin siêu du thuyền tại vương quốc Monaco.'
                      : 'Every VIP chamber at Saigon Marina narrates a distinct maritime chapter. From the sun-bathed azure inspiration of the French Riviera to the deep, warm prestige of Monaco superyachts.'}
                  </p>
                  <p className="font-sans text-[10px] sm:text-[11px] leading-relaxed font-light text-white/60">
                    {lang === 'vi'
                      ? 'Nơi kiến trúc giao hòa cùng làn gió tự nhiên của sông nước, tạo dựng không gian lý tưởng cho những cuộc đàm thoại quan trọng và những bữa tiệc tối riêng tư sang trọng.'
                      : 'Where spatial structure marries the gentle river waves, forming a perfect setting for important conversations and intimate royal dinners.'}
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-0 right-0 w-1/2 h-full origin-left"
                style={{ transformStyle: 'preserve-3d', zIndex: getZIndex(2) }}
                animate={{ rotateY: currentSheet >= 3 ? -180 : 0 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              >
                <div 
                  className="absolute inset-0 bg-[#14161c] border border-white/10 rounded-r-md p-10 sm:p-12 flex flex-col justify-between shadow-2xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute inset-6 border border-white/5 pointer-events-none" />
                  <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase block text-right">
                    04 / THE CHAMBERS
                  </span>

                  <div className="grid grid-cols-12 gap-2 flex-1 my-3 overflow-hidden">
                    <div 
                      onClick={() => openZoom(albumImages.spaces[0])}
                      className="group relative col-span-7 h-full overflow-hidden border-[2.5px] border-[#1d212b] bg-white/5 shadow-xl cursor-pointer"
                    >
                      <img src={albumImages.spaces[0].src} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" alt="Rivia" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                        <FiZoomIn className="text-white/60 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                    <div className="col-span-5 flex flex-col gap-2 h-full">
                      <div 
                        onClick={() => openZoom(albumImages.spaces[1])}
                        className="group relative flex-1 overflow-hidden border-[2.5px] border-[#1d212b] bg-white/5 shadow-md cursor-pointer"
                      >
                        <img src={albumImages.spaces[1].src} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" alt="Monaco" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                          <FiZoomIn className="text-white/60 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </div>
                      <div 
                        onClick={() => openZoom(albumImages.spaces[2])}
                        className="group relative flex-1 overflow-hidden border-[2.5px] border-[#1d212b] bg-white/5 shadow-md cursor-pointer"
                      >
                        <img src={albumImages.spaces[2].src} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" alt="Corridor" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                          <FiZoomIn className="text-white/60 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="font-sans text-[8px] sm:text-[9px] text-white/40 italic leading-relaxed text-right">
                    {lang === 'vi' ? 'Nội thất Rivia, Monaco & Hành lang sông' : 'Rivia & Monaco chambers and Riverview Passage'}
                  </p>
                </div>

                <div 
                  className="absolute inset-0 bg-[#14161c] border border-white/10 rounded-l-md p-8 lg:p-10 flex flex-col justify-center shadow-2xl"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-3">
                    05 / GASTRONOMY
                  </span>
                  <h3 className="font-serif text-base sm:text-lg text-white font-light uppercase tracking-widest mb-3.5">
                    {lang === 'vi' ? 'Nghệ Thuật Mỹ Vị' : 'Gastronomic Artistry'}
                  </h3>
                  <p className="font-sans text-[10px] sm:text-[11px] leading-relaxed font-light text-white/60 mb-3.5">
                    {lang === 'vi'
                      ? 'Nguồn hải sản tự nhiên đánh bắt trong ngày là trái tim của căn bếp Saigon Marina. Dưới lửa than củi sồi rực hồng, hương vị biển khơi được đánh thức trọn vẹn, kết tinh thành các tuyệt tác đậm chất mỹ học hiện đại.'
                      : 'Fresh day-catch wild seafood is the beating heart of Saigon Marina. Over glowing oakwood fires, natural marine flavors are fully awakened, crystallizing into celebrated culinary gems.'}
                  </p>
                  <p className="font-sans text-[10px] sm:text-[11px] leading-relaxed font-light text-white/60">
                    {lang === 'vi'
                      ? 'Bên cạnh đó, tủ rượu vang Sommelier Cellar quy tụ những niên hiệu trứ danh là mảnh ghép kết vị hoàn mỹ cho mỗi món ăn, kiến tạo nên bản giao hương vị giác khó phai.'
                      : "Alongside, our elite Sommelier's Cellar collection brings together legendary vintages, creating a perfect flavor pairing that lingers beautifully on the palate."}
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-0 right-0 w-1/2 h-full origin-left"
                style={{ transformStyle: 'preserve-3d', zIndex: getZIndex(3) }}
                animate={{ rotateY: currentSheet >= 4 ? -180 : 0 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              >
                <div 
                  className="absolute inset-0 bg-[#14161c] border border-white/10 rounded-r-md p-8 lg:p-10 flex flex-col justify-between shadow-2xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase block text-right">
                    06 / CULINARY EXHIBITION
                  </span>

                  <div className="grid grid-cols-2 gap-2 flex-1 my-3 overflow-hidden">
                    {albumImages.dishes.map((img, idx) => (
                      <div 
                        key={idx}
                        onClick={() => openZoom(img)}
                        className="group relative w-full h-full overflow-hidden border-[2.5px] border-[#1d212b] bg-white/5 shadow-md cursor-pointer rounded-sm"
                      >
                        <img src={img.src} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" alt={`Dish ${idx}`} />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                          <FiZoomIn className="text-white/60 text-base opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="font-sans text-[8px] sm:text-[9px] text-white/40 italic leading-relaxed text-right">
                    {lang === 'vi' ? 'Hải sản nướng, hàu tươi, sò điệp & vang đỏ' : 'Grilled lobster, raw oysters, scallops & wine pairing'}
                  </p>
                </div>

                <div 
                  className="absolute inset-0 bg-[#14161c] border border-white/10 rounded-l-md p-10 sm:p-12 flex flex-col justify-center items-center text-center shadow-2xl"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-3">
                    07 / EXPERIENCE
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-white font-light uppercase tracking-widest mb-4">
                    {lang === 'vi' ? 'Khoảnh Khắc Giao Hòa' : 'A Shared Haven'}
                  </h3>
                  <p className="font-sans text-[10px] sm:text-[11px] leading-relaxed font-light text-white/60 mb-6 max-w-sm">
                    {lang === 'vi'
                      ? 'Dưới ánh hoàng hôn rực rỡ buông xuống trên dòng sông, bên những ly champagne lấp lánh và bữa tối thượng hạng. Saigon Marina luôn sẵn sàng đồng hành cùng bạn để lưu giữ những chương kỷ niệm tuyệt đẹp nhất.'
                      : 'Under the golden rays of sunset kissing the river, amidst sparkling champagne and haute cuisine. Saigon Marina stands ready to accompany you in crafting your most treasured visual memories.'}
                  </p>
                  
                  <Link
                    to="/#booking"
                    className="px-6 py-2.5 bg-[#c3a875] hover:bg-[#b09664] border border-transparent text-[9px] tracking-widest text-black uppercase transition-all duration-300 font-light rounded-sm cursor-none shadow-lg active:scale-95"
                  >
                    {lang === 'vi' ? 'ĐẶT BÀN NGAY' : 'BOOK AN EXPERIENCE'}
                  </Link>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-0 right-0 w-1/2 h-full origin-left"
                style={{ transformStyle: 'preserve-3d', zIndex: getZIndex(4) }}
                animate={{ rotateY: currentSheet >= 5 ? -180 : 0 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              >
                <div 
                  className="absolute inset-0 bg-[#14161c] border border-white/10 rounded-r-md p-10 sm:p-12 flex flex-col justify-center items-center text-center shadow-2xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase mb-5">
                    08 / FIN
                  </span>
                  
                  <div className="flex flex-col items-center max-w-xs gap-3">
                    <p className="font-serif text-xs sm:text-sm text-white/80 italic leading-relaxed text-center">
                      "Taste the deep blue, touch the gentle wind, embrace the royal warmth."
                    </p>
                    <div className="w-8 h-[1px] bg-white/20 my-1.5" />
                    <span className="font-sans text-[8px] tracking-[0.2em] text-white/30 uppercase">
                      SAIGON MARINA - LOOKBOOK
                    </span>
                  </div>

                  <button
                    onClick={nextPage}
                    className="absolute bottom-10 px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 text-[9px] tracking-widest text-white/80 hover:text-white uppercase transition-all duration-300 font-light rounded-sm cursor-none"
                  >
                    {lang === 'vi' ? 'ĐÓNG SÁCH' : 'CLOSE BOOK'}
                  </button>
                </div>

                <div 
                  className="absolute inset-0 bg-[#181a20] border border-white/10 rounded-l-md flex flex-col items-center justify-center p-8 lg:p-10 text-center shadow-2xl"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="absolute inset-5 border border-white/5 pointer-events-none" />
                  <img src="/logo/sg_marina.svg" className="w-20 h-auto mb-6 invert opacity-45" alt="Logo" />
                  <span className="font-serif text-base font-light tracking-[0.2em] text-white/60 uppercase mb-2">
                    SAIGON MARINA
                  </span>
                  <p className="font-sans text-[9px] tracking-[0.25em] text-white/30 uppercase mb-6">
                    THE END
                  </p>

                  <button
                    onClick={restartBook}
                    className="flex items-center gap-2 px-5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 text-[9px] tracking-widest text-white/60 hover:text-white uppercase transition-all duration-300 font-light rounded-sm cursor-none"
                  >
                    <FiRotateCcw className="text-xs" />
                    <span>{lang === 'vi' ? 'ĐỌC LẠI' : 'REOPEN LOOKBOOK'}</span>
                  </button>
                </div>
              </motion.div>

            </motion.div>

            <div className="mt-3 flex items-center justify-center gap-10">
              <button
                onClick={prevPage}
                disabled={currentSheet === 0}
                className="cursor-none flex h-9 w-9 items-center justify-center border border-white/10 text-white/40 hover:text-white transition-colors duration-300 disabled:opacity-0 disabled:pointer-events-none focus:outline-none rounded-full"
                aria-label="Previous page"
              >
                <FiArrowLeft className="w-4.5 h-4.5" />
              </button>
              
              <div className="text-[9px] font-light tracking-[0.3em] text-white/40 uppercase">
                {currentSheet === 0 && (lang === 'vi' ? 'BÌA TRƯỚC' : 'FRONT COVER')}
                {currentSheet === 1 && 'SỐ TRANG: 01 / 02'}
                {currentSheet === 2 && 'SỐ TRANG: 03 / 04'}
                {currentSheet === 3 && 'SỐ TRANG: 05 / 06'}
                {currentSheet === 4 && 'SỐ TRANG: 07 / 08'}
                {currentSheet === 5 && (lang === 'vi' ? 'BÌA SAU' : 'BACK COVER')}
              </div>

              <button
                onClick={nextPage}
                disabled={currentSheet === totalSheets}
                className="cursor-none flex h-9 w-9 items-center justify-center border border-white/10 text-white/40 hover:text-white transition-colors duration-300 disabled:opacity-0 disabled:pointer-events-none focus:outline-none rounded-full"
                aria-label="Next page"
              >
                <FiArrowRight className="w-4.5 h-4.5" />
              </button>
            </div>

          </motion.div>
        )}

      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md cursor-zoom-out"
            onClick={() => setActiveImage(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative max-w-5xl max-h-[85vh] px-4 flex flex-col items-center gap-5"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage.src}
                alt="Zoomed album preview"
                className="max-w-full max-h-[75vh] object-contain border border-white/10 shadow-2xl rounded-sm"
              />
              <p className="font-sans text-xs sm:text-sm font-light text-white/70 italic text-center max-w-2xl px-4 leading-relaxed">
                {activeImage.caption[lang]}
              </p>
              <button
                onClick={() => setActiveImage(null)}
                className="absolute -top-12 right-4 text-white/40 hover:text-white text-3xl focus:outline-none cursor-none hover:scale-105 transition-transform"
                aria-label="Close zoom preview"
              >
                &times;
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
