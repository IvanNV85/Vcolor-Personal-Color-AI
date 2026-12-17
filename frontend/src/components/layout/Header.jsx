import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../features/auth/AuthContext';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { useHomepageTheme } from '../../hooks/useHomepageTheme';
import { UserMenu } from './UserMenu';
import { MobileDrawer } from './MobileDrawer';

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ', icon: 'home', protected: false },
  { to: '/studio', label: 'Phân tích AI', icon: 'auto_fix_high', protected: false },
  { to: '/dossier', label: 'Hồ sơ Sắc diện', icon: 'badge', protected: true },
  { to: '/cosmetics', label: 'Trợ lý Mỹ phẩm', icon: 'palette', protected: true },
];

export function Header() {
  const { isAuthenticated, user, profile, logout } = useAuth();
  const { stopScroll, startScroll } = useSmoothScroll();
  const { isChristmas, toggleTheme } = useHomepageTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.toggle('drawer-open', drawerOpen);
    if (drawerOpen) stopScroll();
    else startScroll();
    return () => {
      document.body.classList.remove('drawer-open');
      startScroll();
    };
  }, [drawerOpen, stopScroll, startScroll]);

  const handleLogout = () => {
    logout();
    if (['/dossier', '/cosmetics'].includes(location.pathname)) {
      navigate('/');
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
                    item.protected && !isAuthenticated
                      ? 'Vui lòng đăng nhập để truy cập'
                      : undefined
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
          <div className="flex items-center gap-space-sm sm:gap-space-md shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isChristmas}
              title={isChristmas ? 'Chuyển về giao diện mặc định' : 'Bật giao diện Giáng Sinh'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full border font-sans text-xs font-medium transition-all duration-300 ${
                isChristmas
                  ? 'bg-primary/10 border-primary/35 text-primary font-semibold shadow-2xs'
                  : 'bg-surface-container-low border-outline-variant/40 text-on-surface-variant hover:border-primary/40 hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isChristmas ? 'park' : 'ac_unit'}
              </span>
              <span className="hidden sm:inline">{isChristmas ? 'Giáng Sinh' : 'Mặc định'}</span>
            </button>

            {isAuthenticated ? (
              <div className="hidden sm:flex">
                <UserMenu user={user} profile={profile} onLogout={handleLogout} />
              </div>
            ) : (
              <Link
                to="/auth"
                className="taste-btn inline-flex items-center justify-center gap-space-xs px-space-md py-2 rounded-full bg-primary-container text-on-primary-container font-label-md text-[12px] tracking-wider uppercase shadow-xs hover:bg-primary hover:text-on-primary transition-all duration-300"
              >
                <span className="material-symbols-outlined text-[16px]">login</span>
                <span>Đăng nhập</span>
              </Link>
            )}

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

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navItems={NAV_ITEMS}
        isAuthenticated={isAuthenticated}
        user={user}
        profile={profile}
        onLogout={handleLogout}
      />
    </>
  );
}
