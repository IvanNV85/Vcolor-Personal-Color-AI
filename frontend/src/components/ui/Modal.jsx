import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

export function Modal({ isOpen, onClose, children, maxWidth = 'max-w-3xl', className = '' }) {
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.body.classList.add('overflow-hidden');
    stopScroll();
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      startScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, stopScroll, startScroll]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-on-surface/75 backdrop-blur-md p-space-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`relative w-full ${maxWidth} bg-surface-container-lowest rounded-xl shadow-2xl border border-outline-variant/30 overflow-hidden max-h-[92dvh] overflow-y-auto ${className}`}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
