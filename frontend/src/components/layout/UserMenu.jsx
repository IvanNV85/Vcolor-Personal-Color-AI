import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

export function UserMenu({ user, profile, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  return (
    <div ref={rootRef} className="relative flex items-center">
      <button
        type="button"
        aria-label="Tài khoản"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
        className="p-0.5 rounded-full bg-surface-container-high hover:ring-2 hover:ring-primary/40 transition-all"
      >
        <img
          alt={user?.name || 'Profile'}
          className="w-8 h-8 rounded-full object-cover"
          src={profile?.portraitUrl || '/assets/images/portraits/thao_linh_soft_autumn.jpg'}
        />
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl p-2 z-50"
          >
            <div className="px-3 py-2 border-b border-outline-variant/20 mb-1">
              <p className="font-label-md text-xs font-semibold text-on-surface truncate">
                {user?.name || 'Thành viên V-color'}
              </p>
              <p className="font-body-sm text-[11px] text-outline truncate">{user?.email}</p>
            </div>
            <Link
              to="/studio/dossier"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-body-sm text-on-surface hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[16px] text-primary">badge</span>
              <span>Hồ sơ Sắc diện</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onLogout?.();
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-body-sm text-error hover:bg-error-container/30 text-left"
            >
              <span className="material-symbols-outlined text-[16px]">logout</span>
              <span>Đăng xuất</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
