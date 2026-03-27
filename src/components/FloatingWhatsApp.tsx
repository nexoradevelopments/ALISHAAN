import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-end gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            className="relative bg-dark-800 border border-gold-600/20 rounded-2xl rounded-br-sm px-4 py-3 shadow-2xl max-w-[200px]"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-dark-700 text-dark-400 flex items-center justify-center hover:text-gold-400 transition-colors"
            >
              <X size={10} />
            </button>
            <p className="text-gold-300 text-xs font-poppins font-medium">Assalamu Alaikum! 👋</p>
            <p className="text-dark-400 text-[10px] font-poppins mt-1">Order your favourite fragrance on WhatsApp</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918446363639?text=Assalamu%20Alaikum!%20I%20want%20to%20order%20from%20Aalishan%20Perfumes.%20Please%20share%20your%20latest%20collection."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-pulse w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-2xl shadow-green-900/40 hover:from-green-400 hover:to-green-500 transition-all duration-300 hover:scale-110"
        onMouseEnter={() => setShowTooltip(true)}
      >
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" />
      </a>
    </div>
  );
}
