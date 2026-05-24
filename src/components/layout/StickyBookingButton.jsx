import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export default function StickyBookingButton() {
  return (
    <motion.a
      href="#booking"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 lg:hidden flex items-center gap-2 px-6 py-3.5 rounded-full bg-luxury-gold text-white font-semibold text-sm shadow-xl shadow-luxury-gold/30"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring' }}
      whileTap={{ scale: 0.95 }}
    >
      <Calendar size={18} />
      Book Now
    </motion.a>
  );
}
