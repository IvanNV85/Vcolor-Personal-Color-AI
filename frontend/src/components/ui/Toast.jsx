import { useEffect } from 'react';

export function Toast({ message, icon = 'check_circle', isVisible, onClose, duration = 3000 }) {
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(timer);
  }, [isVisible, duration, onClose]);

  if (!isVisible || !message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[110] flex items-center gap-3 px-5 py-3.5 rounded-full bg-on-surface text-surface shadow-xl border border-outline-variant/20 animate-[editorialFadeUp_0.3s_ease-out]">
      <span className="material-symbols-outlined text-[18px] text-primary-container">{icon}</span>
      <span className="font-body-sm text-body-sm font-medium">{message}</span>
    </div>
  );
}
