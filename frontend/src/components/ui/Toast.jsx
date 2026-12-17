import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Toast({ message, icon = 'check_circle', isVisible, onClose, duration = 3000 }) {
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(timer);
  }, [isVisible, duration, onClose]);

  return (
    <AnimatePresence>
      {isVisible && message && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-[110] flex items-center gap-3 px-5 py-3.5 rounded-full bg-on-surface text-surface shadow-xl border border-outline-variant/20"
        >
          <span className="material-symbols-outlined text-[18px] text-primary-container">
            {icon}
          </span>
          <span className="font-body-sm text-body-sm font-medium">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
