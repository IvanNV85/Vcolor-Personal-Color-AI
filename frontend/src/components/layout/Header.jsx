import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../../features/auth/AuthContext';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ & Khám phá', icon: 'home', protected: false },
  { to: '/studio', label: 'Studio Phân tích AI', icon: 'auto_fix_high', protected: false },
  { to: '/dossier', label: 'Hồ sơ Sắc diện', icon: 'badge', protected: true },
  { to: '/cosmetics', label: 'Trợ lý Mỹ phẩm', icon: 'palette', protected: true },
];

export function Header() {
  const { isAuthenticated, user, profile, logout } = useAuth();
  const { stopScroll, startScroll } = useSmoothScroll();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.toggle('drawer-open', drawerOpen);
    if (drawerOpen) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => {
      document.body.classList.remove('drawer-open');
      startScroll();
    };
  }, [drawerOpen, stopScroll, startScroll]);

  const handleAuthAction = () => {
    if (isAuthenticated) {
      logout();
      if (['/dossier', '/cosmetics'].includes(location.pathname)) {
        navigate('/');
      }
    } else {
      navigate('/auth');
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-xl border-b border-outline-variant/20 shadow-[0_1px_12px_rgba(31,27,24,0.03)]">
        <div className="h-20 w-full px-margin-mobile md:px-margin flex items-center justify-between gap-gutter">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-space-md shrink-0 group">
            <img
              alt="V-color Logo"
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105 duration-300"
              src="/assets/icons/vcolor-logo.svg"
            />
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm text-primary tracking-wide leading-none">
                V-color
              </span>
              <span className="tagline-hidden-xs font-label-sm text-label-sm text-outline tracking-widest uppercase mt-0.5">
                Personal Color AI
              </span>
            </div>
          </Link>

          {/* Desktop Pill Navigation Menu */}
          <nav className="hidden xl:flex items-center gap-space-xs p-space-xs bg-surface-container-low/90 backdrop-blur-md rounded-full border border-outline-variant/30">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  title={
                    item.protected && !isAuthenticated ? 'Vui lòng đăng nhập để truy cập' : undefined
                  }
                  className={`relative px-space-md py-1.5 rounded-full font-label-md text-label-md transition-colors duration-200 ${
                    isActive
                      ? 'text-on-secondary-container font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="headerActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-secondary-container shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)] -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {item.protected && !isAuthenticated && (
                    <span className="relative z-10 material-symbols-outlined text-[14px] ml-1 opacity-65 align-middle">
                      lock
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Actions & Status Profile */}
          <div className="flex items-center gap-space-md shrink-0">
            <button
              type="button"
              onClick={handleAuthAction}
              title={
                isAuthenticated
                  ? `Đang đăng nhập: ${user?.name || user?.email}`
                  : 'Đăng nhập hoặc đăng ký tài khoản V-color'
              }
              className={`taste-btn inline-flex items-center justify-center gap-space-xs px-space-md py-2 rounded-full font-label-md text-[12px] tracking-wider uppercase transition-all duration-300 ${
                isAuthenticated
                  ? 'bg-surface-container-low text-on-surface border border-outline-variant/40 hover:bg-surface-container'
                  : 'bg-primary-container text-on-primary-container shadow-xs hover:bg-primary hover:text-on-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isAuthenticated ? 'logout' : 'login'}
              </span>
              <span>{isAuthenticated ? 'Đăng xuất' : 'Đăng nhập'}</span>
            </button>

            <div className="hidden sm:flex items-center gap-space-xs pl-space-xs">
              <Link
                to="/dossier"
                aria-label="Mục đã lưu"
                className="w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">bookmark</span>
              </Link>
              <button
                aria-label="Thông báo"
                className="w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors relative"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">notifications</span>
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-primary" />
              </button>
              <Link
                to="/dossier"
                className="p-0.5 rounded-full bg-surface-container-high hover:ring-2 hover:ring-primary/40 transition-all ml-1"
              >
                <img
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover"
                  src={profile?.portraitUrl || '/assets/images/portraits/thao_linh_soft_autumn.jpg'}
                />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label="Mở menu điều hướng"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="xl:hidden w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[90] bg-on-surface/50 backdrop-blur-sm xl:hidden"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              id="mobileNavDrawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[95] w-[300px] max-w-[85vw] bg-surface-container-lowest shadow-2xl border-l border-outline-variant/30 flex flex-col xl:hidden"
            >
        <div className="h-20 px-5 flex items-center justify-between border-b border-outline-variant/20">
          <div className="flex items-center gap-2.5">
            <img src="/assets/icons/vcolor-logo.svg" alt="V-color" className="h-7 w-auto" />
            <span className="font-headline-sm text-lg text-primary font-semibold">V-color</span>
          </div>
          <button
            type="button"
            aria-label="Đóng menu"
            onClick={() => setDrawerOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <nav className="flex-1 p-5 flex flex-col gap-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-sm transition-colors ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`
              }
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {item.protected && !isAuthenticated && (
                <span className="material-symbols-outlined text-[15px] opacity-60">lock</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-5 border-t border-outline-variant/20 bg-surface-container-low/50">
          {isAuthenticated ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={profile?.portraitUrl || '/assets/images/portraits/thao_linh_soft_autumn.jpg'}
                  alt="Avatar"
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="font-label-md text-xs text-on-surface font-semibold truncate">
                    {user?.name || 'Thành viên V-color'}
                  </p>
                  <p className="font-body-sm text-[11px] text-outline truncate">{user?.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAuthAction}
                className="w-full py-2.5 rounded-full bg-surface-container border border-outline-variant/40 text-on-surface font-label-md text-xs uppercase tracking-wider"
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="w-full py-3 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">login</span>
              <span>Đăng nhập / Đăng ký</span>
            </Link>
          )}
        </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
