import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!dismissed) setVisible(true);
  }, [dismissed]);

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 80, scale: 0.9 }}
          transition={{ type: 'spring' as const, stiffness: 340, damping: 28 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
        >
          {/* Dismiss */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setDismissed(true)}
            className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer text-[#899298] hover:text-white transition-colors"
            style={{ background: 'rgba(8,18,28,0.8)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            ×
          </motion.button>

          {/* CTA button */}
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(137,207,244,0.45)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring' as const, stiffness: 400, damping: 20 }}
            className="relative flex items-center gap-3 font-display font-black text-[#003548] rounded-2xl cursor-pointer overflow-hidden"
            style={{ padding: '0.9rem 1.75rem', background: '#89cff4', fontSize: '0.9rem' }}
          >
            {/* Shimmer */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%)',
                backgroundSize: '200% 100%',
              }}
              animate={{ backgroundPosition: ['200% center', '-200% center'] }}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
            />

            {/* Pulse ring behind */}
            <motion.div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              animate={{ boxShadow: ['0 0 0 0 rgba(137,207,244,0.5)', '0 0 0 14px rgba(137,207,244,0)'] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />

            <Calendar size={17} />
            <span>Agendar valoración gratuita</span>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
