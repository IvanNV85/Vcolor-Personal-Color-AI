import { useEffect } from 'react';

export function Modal({ isOpen, onClose, children, maxWidth = 'max-w-3xl', className = '' }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.body.classList.add('overflow-hidden');
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-on-surface/75 backdrop-blur-md p-space-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${maxWidth} bg-surface-container-lowest rounded-xl shadow-2xl border border-outline-variant/30 overflow-hidden max-h-[92dvh] overflow-y-auto ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
