import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Select({
  value,
  onChange,
  options = [],
  prefix,
  icon,
  ariaLabel,
  defaultValue = 'all',
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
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

  const activeOption = options.find((opt) => opt.value === value) || options[0];
  const isFiltered = value !== defaultValue;

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-label-md transition-all duration-200 ${
          isFiltered || open
            ? 'bg-primary-fixed/40 border-primary/60 text-on-surface shadow-2xs'
            : 'bg-surface-container-low border-outline-variant/40 text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
        }`}
      >
        {icon && (
          <span className="material-symbols-outlined text-[16px] text-primary">{icon}</span>
        )}
        <span className="whitespace-nowrap">
          {prefix && <span className="text-outline font-normal mr-1">{prefix}</span>}
          <span className={isFiltered ? 'font-semibold text-primary' : 'font-medium text-on-surface'}>
            {activeOption?.label}
          </span>
        </span>
        <span
          className={`material-symbols-outlined text-[18px] text-outline transition-transform duration-200 ${
            open ? 'rotate-180 text-primary' : ''
          }`}
        >
          expand_more
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-2 min-w-[210px] max-h-64 overflow-y-auto rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl p-1.5 z-50"
          >
            {options.map((opt) => {
              const selected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange?.(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-left text-xs font-body-sm flex items-center justify-between gap-3 transition-colors ${
                      selected
                        ? 'bg-primary-fixed/50 text-primary font-semibold'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {selected && (
                      <span className="material-symbols-outlined text-[16px] text-primary shrink-0">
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
