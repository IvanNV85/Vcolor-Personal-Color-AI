import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useHomepageTheme } from '../../hooks/useHomepageTheme';

const THEME_OPTIONS = [
  { id: 'default', label: 'Mặc định', icon: 'palette', dot: '#775A19' },
  { id: 'christmas', label: 'Giáng Sinh', icon: 'park', dot: '#8B1E2B' },
  { id: 'tet', label: 'Tết', icon: 'local_florist', dot: '#B8292F' },
];

export function ThemeSwitcher() {
  const { theme, setThemeMode } = useHomepageTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const active = THEME_OPTIONS.find((opt) => opt.id === theme) || THEME_OPTIONS[0];
  const isCustom = theme !== 'default';

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        title="Chọn giao diện"
        className={`h-9 inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 rounded-full border font-sans text-xs font-semibold transition-all duration-300 ${
          isCustom
            ? 'bg-primary/10 border-primary/35 text-primary shadow-2xs'
            : 'bg-surface-container-low border-outline-variant/40 text-on-surface-variant hover:border-primary/40 hover:text-primary'
        }`}
      >
        <span className="material-symbols-outlined text-[16px]">{active.icon}</span>
        <span className="hidden sm:inline">{active.label}</span>
        <span className="material-symbols-outlined text-[15px] opacity-70">expand_more</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-2 w-44 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl p-1.5 z-50"
          >
            {THEME_OPTIONS.map((opt) => {
              const selected = opt.id === theme;
              return (
                <li key={opt.id} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      setThemeMode(opt.id);
                      setOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-xs font-sans flex items-center justify-between gap-2 transition-colors ${
                      selected
                        ? 'bg-primary-fixed/50 text-primary font-semibold'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/10"
                        style={{ backgroundColor: opt.dot }}
                      />
                      <span>{opt.label}</span>
                    </span>
                    {selected && (
                      <span className="material-symbols-outlined text-[15px] text-primary">
                        check
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
