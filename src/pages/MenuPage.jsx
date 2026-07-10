import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import MenuBanner from '../components/MenuBanner';
import ExceptionalFlavors from '../components/ExceptionalFlavors';
import SignatureDishes from '../components/SignatureDishes';
import ChefRecommend from '../components/ChefRecommend';
import CategoriesMenu from '../components/CategoriesMenu';
import BookingForm from '../components/BookingForm';

const sectionRevealVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function MenuPage() {
  const { lang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex min-h-screen w-full flex-col bg-[#111111] text-[#F5F5F5]"
    >
      {/* Cinematic Menu Banner */}
      <MenuBanner lang={lang} />

      {/* Exceptional Flavors Section */}
      <ExceptionalFlavors lang={lang} />

      {/* Signature Dishes Section */}
      <SignatureDishes lang={lang} />

      {/* Full Categories Menu Section */}
      <CategoriesMenu lang={lang} />

      {/* Chef's Recommendation Section */}
      <ChefRecommend lang={lang} />

      {/* Booking Form Section */}
      <BookingForm />
    </motion.div>
  );
}
