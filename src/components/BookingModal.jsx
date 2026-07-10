import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheckCircle } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function BookingModal({ isOpen, onClose }) {
  const { lang } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !date || !time) {
      return;
    }
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setDate('');
    setTime('');
    setMessage('');
    setIsSubmitted(false);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-none"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-[#07090C]/90 border border-white/10 rounded-sm p-6 sm:p-10 shadow-2xl backdrop-blur-2xl z-10 overflow-hidden"
          >
            {/* Ambient background glow inside modal */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-sky-500/[0.003] blur-[80px] pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors cursor-none p-2 focus:outline-none"
              aria-label="Close modal"
            >
              <FiX size={18} />
            </button>

            {/* Title */}
            <div className="flex flex-col items-center text-center mb-8 select-none">
              <h2 className="font-serif text-2xl font-light text-white uppercase tracking-[0.25em] leading-none">
                {lang === 'vi' ? 'ĐẶT BÀN' : 'RESERVATION'}
              </h2>
            </div>

            <div className="w-full relative">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="modal-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-4 w-full"
                  >
                    {/* Row 1: Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'vi' ? 'Họ và Tên' : 'Full Name'} 
                        required
                        className="w-full bg-white/[0.015] border border-white/10 rounded-sm py-3 px-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/25 focus:bg-white/[0.03] transition-all"
                      />
                      <input 
                        type="tel" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={lang === 'vi' ? 'Số Điện Thoại' : 'Phone Number'} 
                        required
                        className="w-full bg-white/[0.015] border border-white/10 rounded-sm py-3 px-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/25 focus:bg-white/[0.03] transition-all"
                      />
                    </div>

                    {/* Row 2: Email & Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email" 
                        required
                        className="w-full bg-white/[0.015] border border-white/10 rounded-sm py-3 px-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/25 focus:bg-white/[0.03] transition-all"
                      />
                      <input 
                        type="text" 
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        onFocus={(e) => e.target.type = 'date'}
                        onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                        placeholder={lang === 'vi' ? 'Ngày Đặt Bàn (ngày/tháng/năm)' : 'Reservation Date (dd/mm/yyyy)'}
                        required
                        className="w-full bg-white/[0.015] border border-white/10 rounded-sm py-3 px-4 text-white text-sm placeholder-white/20 [color-scheme:dark] focus:outline-none focus:border-white/25 focus:bg-white/[0.03] transition-all"
                      />
                    </div>

                    {/* Row 3: Time Dropdown */}
                    <div className="relative w-full">
                      <select 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                        className="w-full bg-white/[0.015] border border-white/10 rounded-sm py-3 px-4 text-white/50 text-sm focus:outline-none focus:border-white/25 focus:bg-white/[0.03] focus:text-white transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled className="bg-[#07090C] text-white/30">{lang === 'vi' ? 'Khung Giờ' : 'Preferred Time'}</option>
                        <option value="11:30" className="bg-[#07090C] text-white">11:30 AM</option>
                        <option value="12:30" className="bg-[#07090C] text-white">12:30 PM</option>
                        <option value="13:30" className="bg-[#07090C] text-white">1:30 PM</option>
                        <option value="17:30" className="bg-[#07090C] text-white">5:30 PM</option>
                        <option value="19:00" className="bg-[#07090C] text-white">7:00 PM</option>
                        <option value="20:30" className="bg-[#07090C] text-white">8:30 PM</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/30">
                        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Row 4: Message Textarea */}
                    <div className="flex flex-col gap-2">
                      <textarea 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={lang === 'vi' ? 'Ghi chú (Yêu cầu đặc biệt, dị ứng...)' : 'Notes (Special requests, allergies...)'} 
                        rows={3}
                        className="w-full bg-white/[0.015] border border-white/10 rounded-sm py-3 px-4 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/25 focus:bg-white/[0.03] transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="mt-4 flex justify-center w-full">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="border border-white/20 hover:border-white hover:bg-white/5 text-white py-3 px-12 text-[10px] sm:text-[11px] tracking-[0.3em] uppercase rounded-sm active:scale-[0.98] transition-all duration-300 flex items-center justify-center focus:outline-none cursor-none"
                      >
                        {isSubmitting ? (
                          <div className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          lang === 'vi' ? 'Đặt Bàn Ngay' : 'Book Now'
                        )}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="modal-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center justify-center text-center py-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="text-white mb-6"
                    >
                      <FiCheckCircle size={48} className="text-white/70" />
                    </motion.div>
                    
                    <h3 className="font-serif text-xl font-light text-white uppercase tracking-wider mb-2">
                      {lang === 'vi' ? 'Gửi Yêu Cầu Thành Công' : 'Reservation Submitted Successfully'}
                    </h3>
                    
                    <p className="font-sans text-xs text-white/50 leading-relaxed font-light max-w-sm mb-8">
                      {lang === 'vi' 
                        ? 'Cảm ơn bạn đã lựa chọn Saigon Marina. Nhân viên của chúng tôi sẽ liên hệ xác nhận bàn đặt của quý khách trong vòng 15 phút.'
                        : 'Thank you for choosing Saigon Marina. Our team will contact you to confirm your reservation within 15 minutes.'}
                    </p>

                    <button
                      onClick={handleClose}
                      className="border border-white/20 hover:border-white hover:bg-white/5 text-white py-3 px-10 text-[9px] sm:text-[10px] tracking-[0.25em] uppercase transition-colors duration-300 rounded-sm focus:outline-none cursor-none"
                    >
                      {lang === 'vi' ? 'Hoàn Tất' : 'Done'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
