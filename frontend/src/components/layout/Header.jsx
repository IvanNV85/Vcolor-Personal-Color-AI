import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../features/auth';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { ThemeSwitcher } from './ThemeSwitcher';
import { UserMenu } from './UserMenu';
import { MobileDrawer } from './MobileDrawer';

const LANDING_NAV_ITEMS = [
  { id: 'introSection', label: 'Giới thiệu', icon: 'info' },
  { id: 'seasonsSection', label: '16 Sắc diện', icon: 'palette' },
  { id: 'processSection', label: 'Quy trình', icon: 'route' },
  { id: 'subscriptionSection', label: 'Bảng giá', icon: 'workspace_premium' },
  { id: 'faqSection', label: 'Hỏi đáp', icon: 'help' },
];

const STUDIO_NAV_ITEMS = [
  { to: '/studio', label: '1. Phân tích AI', icon: 'auto_fix_high', end: true },
  { to: '/studio/dossier', label: '2. Hồ sơ Sắc diện', icon: 'badge', end: false },
  { to: '/studio/cosmetics', label: '3. Mỹ phẩm', icon: 'palette', end: false },
];

export function Header() {
  const { isAuthenticated, user, profile, logout } = useAuth();
  const { stopScroll, startScroll, scrollTo } = useSmoothScroll();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('introSection');
  const location = useLocation();
  const navigate = useNavigate();

  const isStudio = location.pathname.startsWith('/studio');

  useEffect(() => {
    document.body.classList.toggle('drawer-open', drawerOpen);
    if (drawerOpen) stopScroll();
    else startScroll();
    return () => {
      document.body.classList.remove('drawer-open');
      startScroll();
    };
  }, [drawerOpen, stopScroll, startScroll]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      scrollTo(el, { offset: -80, duration: 1.0 });
    }
  };

  const handleLogout = () => {
    logout();
    if (isStudio) navigate('/');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-xl border-b border-outline-variant/20 shadow-[0_1px_12px_rgba(31,27,24,0.03)]">
        <div className="h-20 w-full px-margin-mobile md:px-margin flex items-center justify-between gap-gutter">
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

          <nav className="hidden xl:flex items-center gap-space-xs p-space-xs bg-surface-container-low/90 backdrop-blur-md rounded-full border border-outline-variant/30">
            {isStudio
              ? STUDIO_NAV_ITEMS.map((item) => {
                  const isActive = item.end
                    ? location.pathname === item.to
                    : location.pathname.startsWith(item.to);
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={`relative px-space-md py-1.5 rounded-full font-label-md text-label-md transition-colors duration-200 ${
                        isActive
                          ? 'text-on-secondary-container font-semibold'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="headerActivePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 38, mass: 0.8 }}
                          className="absolute inset-0 rounded-full bg-secondary-container shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)] -z-10"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </NavLink>
                  );
                })
              : LANDING_NAV_ITEMS.map((item) => {
                  const isActive = location.pathname === '/' && activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`relative px-space-md py-1.5 rounded-full font-label-md text-label-md transition-colors duration-200 ${
                        isActive
                          ? 'text-on-secondary-container font-semibold'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="headerActivePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 38, mass: 0.8 }}
                          className="absolute inset-0 rounded-full bg-secondary-container shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)] -z-10"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
          </nav>

          <div className="flex items-center gap-space-sm sm:gap-space-md shrink-0">
            <ThemeSwitcher />

            {!isStudio && (
              <Link
                to="/studio"
                className="taste-btn hidden sm:inline-flex h-9 items-center justify-center gap-1.5 px-4 rounded-full bg-primary text-on-primary font-sans text-xs font-semibold shadow-sm hover:bg-primary/90 transition-all duration-300"
              >
                <span className="material-symbols-outlined text-[16px]">auto_fix_high</span>
                <span>Studio AI</span>
              </Link>
            )}

            {isAuthenticated ? (
              <div className="hidden sm:flex">
                <UserMenu user={user} profile={profile} onLogout={handleLogout} />
              </div>
            ) : (
              <Link
                to={isStudio ? `/auth?redirect=${encodeURIComponent(location.pathname.slice(1))}` : '/auth'}
                className="taste-btn hidden sm:inline-flex h-9 items-center justify-center gap-1.5 px-4 rounded-full border border-outline-variant/40 bg-surface-container-lowest text-on-surface font-sans text-xs font-semibold shadow-xs hover:bg-surface-container transition-all duration-300"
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
        isStudio={isStudio}
        studioItems={STUDIO_NAV_ITEMS}
        landingItems={LANDING_NAV_ITEMS}
        onScrollSection={scrollToSection}
        isAuthenticated={isAuthenticated}
        user={user}
        profile={profile}
        onLogout={handleLogout}
      />
    </>
  );
}
