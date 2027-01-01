import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

export function MobileDrawer({
  isOpen,
  onClose,
  isStudio,
  studioItems,
  landingItems,
  onScrollSection,
  isAuthenticated,
  user,
  profile,
  onLogout,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] bg-on-surface/50 backdrop-blur-sm xl:hidden"
            onClick={onClose}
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
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container text-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <nav className="flex-1 p-5 flex flex-col gap-2 overflow-y-auto">
              {isStudio ? (
                <>
                  {studioItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={onClose}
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
                    </NavLink>
                  ))}
                  <Link
                    to="/"
                    onClick={onClose}
                    className="mt-2 flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-sm text-on-surface-variant hover:bg-surface-container-low"
                  >
                    <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                    <span>Về trang giới thiệu</span>
                  </Link>
                </>
              ) : (
                <>
                  {landingItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onScrollSection(item.id);
                      }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-sm text-left text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                      <span className="flex-1">{item.label}</span>
                    </button>
                  ))}
                  <Link
                    to="/studio"
                    onClick={onClose}
                    className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold"
                  >
                    <span className="material-symbols-outlined text-[18px]">auto_fix_high</span>
                    <span>Trải nghiệm Studio AI</span>
                  </Link>
                </>
              )}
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
                    onClick={() => {
                      onClose();
                      onLogout?.();
                    }}
                    className="w-full py-2.5 rounded-full bg-surface-container border border-outline-variant/40 text-on-surface font-label-md text-xs uppercase tracking-wider"
                  >
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={onClose}
                  className="w-full py-3 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">login</span>
                  <span>Đăng nhập</span>
                </Link>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
