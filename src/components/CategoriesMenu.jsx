import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const categories = [
  {
    id: 'raw',
    nameVi: 'HẢI SẢN TƯƠI SỐNG',
    nameEn: 'FRESH SEAFOOD',
  },
  {
    id: 'main',
    nameVi: 'MÓN CHÍNH',
    nameEn: 'MAIN COURSES',
  },
  {
    id: 'appetizers',
    nameVi: 'MÓN KHAI VỊ',
    nameEn: 'APPETIZERS',
  },
  {
    id: 'cellar',
    nameVi: 'THƯ VIỆN VANG TUYỂN',
    nameEn: "SOMMELIER'S CELLAR",
  },
];

const menuData = {
  raw: [
    {
      id: 'oysters',
      name: {
        vi: 'Hàu Đá Vân Đồn Tuyển Chọn',
        en: 'Selected Van Don Rock Oysters',
      },
      desc: {
        vi: 'Hàu đá tươi khai thác trong ngày, phục vụ kèm sốt mignonette giấm vang đỏ, trân châu chanh leo và muối biển hồng Himalaya.',
        en: 'Fresh rock oysters harvested daily, served with red wine vinegar mignonette, passionfruit pearls, and pink Himalayan sea salt.',
      },
      price: '380.000 VNĐ',
      pairing: {
        vi: 'Chablis Chardonnay (France) - Độ axit giòn giã làm nổi bật vị béo ngọt tự nhiên của hàu.',
        en: 'Chablis Chardonnay (France) - Crisp acidity highlights the natural creamy sweetness of the oysters.',
      },
      image: '/images/homepage/food_2.jpg',
    },
    {
      id: 'tataki',
      name: {
        vi: 'Tataki Cá Hồi Đại Tây Dương',
        en: 'Atlantic Salmon Tataki',
      },
      desc: {
        vi: 'Cá hồi áp chảo tái mặt, thái lát mỏng, rưới sốt ponzu cam yuzu gừng, mousse bơ sáp Đắk Lắk và vừng đen rang thơm.',
        en: 'Seared Atlantic salmon sashimi-grade, thinly sliced, drizzled with ginger-yuzu ponzu, local avocado mousse, and toasted black sesame.',
      },
      price: '460.000 VNĐ',
      pairing: {
        vi: 'Sauvignon Blanc Marlborough (New Zealand) - Hương trái cây tươi mát bắt cặp hoàn hảo với bơ béo và cá hồi.',
        en: 'Sauvignon Blanc Marlborough (New Zealand) - Fresh tropical fruit notes pair beautifully with rich salmon and avocado.',
      },
      image: '/images/homepage/food_5.png',
    },
    {
      id: 'scallops',
      name: {
        vi: 'Sò Điệp Nhật Bản Áp Chảo',
        en: 'Pan-Seared Hokkaido Scallops',
      },
      desc: {
        vi: 'Sò điệp Hokkaido áp chảo cháy cạnh, súp lơ trắng nghiền bơ nhuyễn mịn, dầu nấm truffle trắng và mầm củ cải đỏ.',
        en: 'Hokkaido scallops pan-seared to golden perfection, served with velvety cauliflower purée, white truffle oil, and radish microgreens.',
      },
      price: '520.000 VNĐ',
      pairing: {
        vi: 'Pinot Grigio Alto Adige (Italy) - Vị khô, thanh lịch với nốt hương hoa quả thanh mát tôn vinh vị sò điệp ngọt mềm.',
        en: 'Pinot Grigio Alto Adige (Italy) - Dry, elegant, floral notes enhance the tender sweetness of scallops.',
      },
      image: '/images/homepage/food_3.jpg',
    },
    {
      id: 'seabass',
      name: {
        vi: 'Carpaccio Cá Chẽm Sốt Chanh Dây',
        en: 'Wild Sea Bass Carpaccio',
      },
      desc: {
        vi: 'Lát mỏng cá chẽm tự nhiên, sốt dầu chanh dây tươi chua thanh, củ cải đỏ bào mỏng và lá húng quế biển.',
        en: 'Thinly sliced wild sea bass, passionfruit citrus dressing, shaved radish, and sea basil.',
      },
      price: '440.000 VNĐ',
      pairing: {
        vi: 'Sauvignon Blanc (New Zealand) - Độ axit giòn giã hài hòa tuyệt vời với vị chua thanh của chanh dây.',
        en: 'Sauvignon Blanc (New Zealand) - Crisp acidity balances the passionfruit tang beautifully.',
      },
      image: '/images/homepage/food_2.jpg',
    },
  ],
  main: [
    {
      id: 'lobster',
      name: {
        vi: 'Tôm Hùm Boston Đốt Rượu Cognac',
        en: 'Cognac-Flambéed Boston Lobster',
      },
      desc: {
        vi: 'Tôm hùm Boston nguyên con áp chảo sốt kem bơ hành tăm Pháp, đốt lửa rượu Remy Martin Cognac thượng hạng tại bàn nướng.',
        en: 'Whole live Boston lobster, pan-seared with French shallot cream butter, flambéed with premium Remy Martin Cognac at your table side.',
      },
      price: '1.950.000 VNĐ',
      pairing: {
        vi: 'Meursault Chardonnay Burgundy (France) - Dòng vang trắng ủ sồi thượng hạng kết hợp ăn ý tuyệt đối với sốt kem bơ tôm hùm.',
        en: 'Meursault Chardonnay Burgundy (France) - Richly oaked white Burgundy matches the decadent lobster cream sauce.',
      },
      image: '/images/homepage/food_1.webp',
    },
    {
      id: 'kingcrab',
      name: {
        vi: 'Trải Nghiệm Cua Hoàng Đế Đút Lò',
        en: 'Oven-Roasted Alaskan King Crab',
      },
      desc: {
        vi: 'Chân cua hoàng đế Alaska khổng lồ đút lò bơ nâu tỏi, thảo mộc đồi cát, ăn kèm ngô ngọt nướng và măng tây xanh.',
        en: 'Giant Alaskan King Crab legs roasted with brown garlic butter, dune herbs, served with sweet corn and asparagus.',
      },
      price: '3.400.000 VNĐ',
      pairing: {
        vi: 'Dom Pérignon Brut Champagne - Vị chua sắc sảo và bọt sủi mịn màng cắt đứt vị bơ béo, tôn lên vị ngọt cua hoàng đế.',
        en: 'Dom Pérignon Brut Champagne - Sharp acidity and fine effervescence balance the rich butter and sweet crab meat.',
      },
      image: '/images/homepage/food_4.avif',
    },
    {
      id: 'snapper',
      name: {
        vi: 'Cá Hồng Đỏ Nướng Sốt Cam Chanh',
        en: 'Whole Oak-Roasted Red Snapper',
      },
      desc: {
        vi: 'Cá hồng đỏ tươi nướng nguyên con trong lò củi, nhồi thảo mộc biển hoang dã, rưới sốt cam chanh tươi mát.',
        en: 'Fresh whole red snapper roasted in wood-fired oven, stuffed with wild coastal herbs and finished with citrus glaze.',
      },
      price: '890.000 VNĐ',
      pairing: {
        vi: 'Pouilly-Fumé (France) - Nốt hương khoáng chất khói đặc trưng cực kỳ hợp với cá nướng da giòn.',
        en: 'Pouilly-Fumé (France) - Flinty, smoky mineral notes match perfectly with crispy-skinned roasted fish.',
      },
      image: '/images/homepage/food_8.png',
    },
    {
      id: 'abalone',
      name: {
        vi: 'Bào Ngư Úc Hầm Nước Dùng Vi Cá',
        en: 'Braised Australian Abalone',
      },
      desc: {
        vi: 'Bào ngư Úc viền xanh hầm chậm 12 tiếng trong nước cốt súp xương đùi gà ta và hải sản khô, dùng kèm cải thìa và nấm đông cô Nhật.',
        en: 'Premium Australian greenlip abalone slow-braised for 12 hours in rich superior chicken and dried seafood broth, baby bok choy, and Japanese shiitake.',
      },
      price: '2.200.000 VNĐ',
      pairing: {
        vi: 'Meursault Chardonnay (France) - Sự kết hợp dày dặn nâng tầm vị đậm đà thơm ngọt của bào ngư.',
        en: 'Meursault Chardonnay (France) - Rich pairing enhances the deep umami of the braised abalone.',
      },
      image: '/images/homepage/food_4.avif',
    },
  ],
  appetizers: [
    {
      id: 'squid',
      name: {
        vi: 'Mực Lá Nướng Than Hoa',
        en: 'Charcoal-Grilled Reef Squid',
      },
      desc: {
        vi: 'Mực lá Côn Đảo tươi rói nướng than hoa củi đước, dầu ô liu ép lạnh, ớt bột xông khói Tây Ban Nha và lá mùi biển.',
        en: 'Fresh Con Dao reef squid grilled over mangrove charcoal, finished with cold-pressed olive oil, Spanish smoked paprika, and sea greens.',
      },
      price: '480.000 VNĐ',
      pairing: {
        vi: 'Provence Rosé (France) - Hương hoa quả mọng tươi tắn làm dịu đi vị cay nồng xông khói của mực.',
        en: 'Provence Rosé (France) - Bright berry notes complement the smoky paprika and grilled squid flavors.',
      },
      image: '/images/homepage/food_10.png',
    },
    {
      id: 'prawns',
      name: {
        vi: 'Tôm Sú Biển Nướng Than Sồi',
        en: 'Oak-Grilled Wild Tiger Prawns',
      },
      desc: {
        vi: 'Tôm sú biển đánh bắt tự nhiên, nướng củi sồi thơm nhẹ mùi khói, sốt bơ tỏi thảo mộc và chanh vàng nướng xém cạnh.',
        en: 'Wild-caught tiger prawns grilled over oakwood fires, brushed with garlic herb butter and served with charred lemon.',
      },
      price: '580.000 VNĐ',
      pairing: {
        vi: 'Dry Riesling (Germany) - Vị chua thanh thoát cân bằng hoàn hảo vị ngậy béo của bơ tỏi.',
        en: 'Dry Riesling (Germany) - Clean, vibrating acidity cuts through the garlic butter richness.',
      },
      image: '/images/homepage/food_7.png',
    },
    {
      id: 'octopus',
      name: {
        vi: 'Bạch Tuộc Nướng Sốt Ớt Xông Khói',
        en: 'Charcoal-Grilled Octopus',
      },
      desc: {
        vi: 'Râu bạch tuộc nướng củi sồi, khoai tây nghiền sốt tỏi, ớt chuông Tây Ban Nha xông khói và sốt chimichurri thảo mộc.',
        en: 'Atlantic octopus tentacle wood-grilled, garlic potato mash, Spanish smoked sweet pepper, and herb chimichurri.',
      },
      price: '620.000 VNĐ',
      pairing: {
        vi: 'Provence Rosé (France) - Hương vị thanh thoát xoa dịu vị cay xông khói nhẹ.',
        en: 'Provence Rosé (France) - Refreshing palate cleanser for grilled smoky flavors.',
      },
      image: '/images/homepage/food_10.png',
    },
    {
      id: 'salad',
      name: {
        vi: 'Salad Rong Biển Sốt Mè Rang',
        en: 'Sea Greens Salad with Sesame',
      },
      desc: {
        vi: 'Sự kết hợp tươi mát của các loại rong biển địa phương, rau xanh củ cải bào mỏng, vừng nướng và sốt mè gừng đặc chế.',
        en: 'Refreshing local sea greens, crisp shaved radish, toasted sesame seeds, and ginger-sesame vinaigrette.',
      },
      price: '240.000 VNĐ',
      pairing: {
        vi: 'Pinot Grigio (Italy) - Hương hoa nhẹ nhàng và hậu vị giòn thanh mát cực hợp vị biển.',
        en: 'Pinot Grigio (Italy) - Crisp, floral palate matches the ocean minerals beautifully.',
      },
      image: '/images/homepage/food_3.jpg',
    },
  ],
  cellar: [
    {
      id: 'chablis',
      name: {
        vi: 'Rượu Vang Trắng Chablis Grand Cru 2020',
        en: 'Chablis Grand Cru White Wine 2020',
      },
      desc: {
        vi: 'Vùng Burgundy (Pháp) - Hương táo xanh, vỏ chanh vàng và khoáng chất đá lửa mát lạnh đặc trưng. Vị khô ráo thanh tao.',
        en: 'Burgundy (France) - Notes of green apple, lemon peel, and cool flinty minerality. Elegant, crisp dry finish.',
      },
      price: '2.800.000 VNĐ',
      pairing: {
        vi: 'Hàu đá sống, Crudo cá hồi tataki.',
        en: 'Recommended with: Raw oysters, Salmon tataki.',
      },
      image: '/images/menupage/ruu1.png',
    },
    {
      id: 'meursault',
      name: {
        vi: 'Rượu Vang Trắng Meursault Burgundy 2019',
        en: 'Meursault Burgundy White Wine 2019',
      },
      desc: {
        vi: 'Vùng Burgundy (Pháp) - Ủ sồi lâu năm với nốt hương hạt dẻ rang, bơ béo và trái cây chín vàng ngọt dịu đầy đặn.',
        en: 'Burgundy (France) - Richly oaked, with toasted hazelnut, vanilla butter, and soft yellow ripe orchard fruits.',
      },
      price: '3.900.000 VNĐ',
      pairing: {
        vi: 'Sò điệp Nhật áp chảo, Tôm hùm đốt rượu.',
        en: 'Recommended with: Pan-seared scallops, Flambéed lobster.',
      },
      image: '/images/menupage/ruu2.png',
    },
    {
      id: 'dom',
      name: {
        vi: 'Champagne Dom Pérignon Vintage Brut',
        en: 'Dom Pérignon Vintage Brut Champagne',
      },
      desc: {
        vi: 'Vùng Champagne (Pháp) - Bong bóng sủi mịn màng, hương bánh mì nướng brioche ấm, trái cây sấy khô và hậu vị khoáng chất kéo dài.',
        en: 'Champagne (France) - Exquisite fine bubbles, toasted brioche, dried fruits, and a luxurious, long mineral finish.',
      },
      price: '9.200.000 VNĐ',
      pairing: {
        vi: 'Cua hoàng đế đút lò bơ tỏi, Tháp hải sản Saigon Marina.',
        en: 'Recommended with: Oven-roasted king crab, Royal seafood tower.',
      },
      image: '/images/menupage/ruu3.png',
    },
    {
      id: 'margaux',
      name: {
        vi: 'Vang Đỏ Château Margaux Premier Cru 2015',
        en: 'Château Margaux Premier Cru 2015',
      },
      desc: {
        vi: 'Vùng Bordeaux (Pháp) - Dòng vang đỏ huyền thoại với hương thơm của quả mọng đen, da thuộc, thuốc lá thượng hạng và hậu vị chát mượt như nhung.',
        en: 'Bordeaux (France) - Legendary red vintage with black fruits, leather, premium tobacco notes, and velvet-smooth tannins.',
      },
      price: '24.500.000 VNĐ',
      pairing: {
        vi: 'Các món nướng thượng hạng hoặc dùng thưởng thức riêng biệt.',
        en: 'Recommended with: Premium grilled steaks or to be savored individually.',
      },
      image: '/images/menupage/ruu4.png',
    },
  ],
};

export default function CategoriesMenu({ lang }) {
  const [activeCategory, setActiveCategory] = useState('raw');
  const filteredDishes = menuData[activeCategory] || [];

  return (
    <section className="relative z-10 overflow-hidden bg-[#111111] pt-12 pb-24 sm:pt-16 sm:pb-32 md:pt-20 md:pb-40">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28">
        {/* Title Block - Left Aligned */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-3xl sm:mb-16"
        >
          <span className="mb-3 block font-sans text-[10px] tracking-[0.3em] text-white/40 uppercase sm:text-xs">
            {lang === 'vi'
              ? 'TRẢI NGHIỆM ẨM THỰC BÊN SÔNG'
              : 'RIVERSIDE GASTRONOMIC EXPERIENCE'}
          </span>
          <h2 className="mb-6 font-serif text-3xl leading-tight font-light tracking-wide text-white sm:text-4xl md:text-5xl">
            {lang === 'vi'
              ? 'Sáng Tạo Tinh Hoa Tuyển Chọn'
              : 'Our Most Celebrated Creations'}
          </h2>
          <p className="font-sans text-xs leading-relaxed font-light text-white/50 sm:text-sm">
            {lang === 'vi'
              ? 'Thực đơn tinh tuyển đặt hải sản đánh bắt trong ngày và nghệ thuật bắt cặp rượu vang làm trọng tâm. Mỗi đĩa ăn là một tác phẩm nghệ thuật giao thoa giữa hương lửa than củi và làn gió mát lành của dòng sông Sài Gòn.'
              : 'A curated menu placing day-catch seafood and fine wine pairings at the center. Each plate is an artistic expression blending wood-fired smoke with the cool breeze of the Saigon River.'}
          </p>
        </motion.div>

        {/* Category selector tabs - Left Aligned, UPPERCASE, Sleek */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full scrollbar-none justify-start gap-8 overflow-x-auto pb-4 text-[10px] font-light tracking-[0.25em] uppercase select-none sm:gap-12 sm:text-xs"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative cursor-none pb-3 transition-colors duration-300 focus:outline-none ${activeCategory === cat.id ? 'text-white' : 'text-white/40 hover:text-white/70'}`}
            >
              {lang === 'vi' ? cat.nameVi : cat.nameEn}
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeCategoryMenuBorder"
                  className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-white"
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </button>
          ))}
        </motion.div>
        {/* Full-width horizontal border line below tabs - Animates sliding open from the left */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative right-1/2 left-1/2 -mr-[50vw] mb-16 -ml-[50vw] h-[1px] w-screen origin-left bg-white/10"
        />

        {/* Dishes Vertical List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full max-w-6xl flex-col gap-12 sm:gap-16"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-12 sm:gap-16"
            >
              {filteredDishes.map((dish, index) => (
                <div key={dish.id} className="group flex flex-col gap-3">
                  {/* Dish Index Number */}
                  <span className="block font-serif text-xl font-light tracking-wide text-white/20 sm:text-3xl">
                    {index + 1}
                  </span>

                  {/* Content Container */}
                  <div className="flex flex-col items-start gap-6 border-b border-white/10 pb-8 sm:flex-row sm:gap-8">
                    {/* Small Left Image */}
                    <div className="relative aspect-[4/3] w-full flex-shrink-0 overflow-hidden rounded-sm border border-white/5 bg-white/5 sm:w-[200px] md:w-[240px]">
                      <img
                        src={dish.image}
                        alt={dish.name[lang]}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    {/* Details Block */}
                    <div className="flex w-full flex-1 flex-col gap-2">
                      {/* Name & Price Row */}
                      <div className="flex w-full items-baseline justify-between gap-4">
                        <h3 className="font-serif text-lg font-light tracking-wide text-white transition-colors group-hover:text-white/90 sm:text-xl">
                          {dish.name[lang]}
                        </h3>
                        <span className="font-sans text-sm font-light whitespace-nowrap text-white/80 sm:text-base">
                          {dish.price}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-1 max-w-3xl text-xs leading-relaxed font-light text-white/50 sm:text-sm">
                        {dish.desc[lang]}
                      </p>

                      {/* Wine Pairing */}
                      {dish.pairing && (
                        <p className="mt-2 text-[10px] font-light text-white/40 italic sm:text-xs">
                          PAIR WITH: {dish.pairing[lang]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
