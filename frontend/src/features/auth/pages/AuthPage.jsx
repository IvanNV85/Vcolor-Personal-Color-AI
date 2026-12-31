import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { AuthShowcase } from '../components/AuthShowcase';
import { LoginForm } from '../components/LoginForm';
import { RegisterForm } from '../components/RegisterForm';
import { SocialAuth } from '../components/SocialAuth';

export function AuthPage() {
  const { user, isAuthenticated, login, register, logout } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const rawRedirect = (searchParams.get('redirect') || '').replace('.html', '').replace(/^\/+/, '');
  const redirectMap = {
    studio: '/studio',
    'studio/dossier': '/studio/dossier',
    'studio/cosmetics': '/studio/cosmetics',
    dossier: '/studio/dossier',
    cosmetics: '/studio/cosmetics',
  };
  const safeRedirect = redirectMap[rawRedirect] || null;

  const [mode, setMode] = useState(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState(() => {
    if (!safeRedirect) return null;
    const labels = {
      '/studio/dossier': 'Hồ sơ Sắc diện',
      '/studio/cosmetics': 'Trợ lý Mỹ phẩm',
      '/studio': 'Studio AI',
    };
    return { type: 'info', message: `Vui lòng đăng nhập hoặc đăng ký để tiếp tục với ${labels[safeRedirect]}.` };
  });

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setFeedback(null);
  };

  const handleLogin = async (payload) => {
    setIsLoading(true);
    setFeedback(null);
    const res = await login(payload);
    setIsLoading(false);
    if (!res.ok) {
      setFeedback({ type: 'error', message: res.error });
      return;
    }
    setFeedback({ type: 'success', message: `Chào mừng ${res.user.fullName || res.user.email}, đang chuyển trang...` });
    setTimeout(() => navigate(safeRedirect || '/dossier'), 350);
  };

  const handleRegister = async (payload) => {
    setIsLoading(true);
    setFeedback(null);
    const res = await register(payload);
    setIsLoading(false);
    if (!res.ok) {
      setFeedback({ type: 'error', message: res.error });
      return;
    }
    setFeedback({ type: 'success', message: `Tạo tài khoản thành công cho ${res.user.fullName || res.user.email}!` });
    setTimeout(() => navigate(safeRedirect || '/studio'), 350);
  };

  const handleSocial = (provider) => {
    setFeedback({
      type: 'info',
      message: `Đăng nhập qua ${provider} hiện chưa được hỗ trợ. Vui lòng sử dụng email và mật khẩu.`,
    });
  };

  const feedbackStyle =
    feedback?.type === 'error'
      ? 'bg-error-container text-on-error-container border-error/30'
      : feedback?.type === 'success'
      ? 'bg-primary-fixed/60 text-on-primary-fixed border-primary/40'
      : 'bg-surface-container text-on-surface border-outline-variant/40';

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative py-6 px-margin-mobile md:px-margin">
      <div className="max-w-5xl w-full mx-auto mb-4 flex items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2.5 group">
          <img
            src="/assets/icons/vcolor-logo.svg"
            alt="V-color Logo"
            className="h-7 w-auto object-contain transition-transform group-hover:scale-105 duration-300"
          />
          <span className="font-headline-sm text-lg text-primary font-semibold tracking-wide">
            V-color
          </span>
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/35 font-sans text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          <span>Về trang chủ</span>
        </Link>
      </div>

      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <AuthShowcase />

        <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl border border-outline-variant/30 shadow-xl p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center p-1 rounded-full bg-surface-container-low border border-outline-variant/30 mb-5" role="tablist">
              {[
                { id: 'login', label: 'Đăng Nhập' },
                { id: 'register', label: 'Đăng Ký Tài Khoản' },
              ].map((tab) => {
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchMode(tab.id)}
                    className={`relative flex-1 py-2 rounded-full font-label-md text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                      active ? 'text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="authModePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-primary shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {feedback && (
              <div className={`flex mb-4 p-3 px-4 rounded-2xl border text-xs font-body-sm items-center gap-2 ${feedbackStyle}`} role="alert">
                <span className="material-symbols-outlined text-[18px] shrink-0">
                  {feedback.type === 'error' ? 'error' : feedback.type === 'success' ? 'check_circle' : 'info'}
                </span>
                <span className="flex-1">{feedback.message}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {mode === 'login' ? (
                <motion.div key="login" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
                  <LoginForm onSubmit={handleLogin} onFeedback={setFeedback} isLoading={isLoading} />
                </motion.div>
              ) : (
                <motion.div key="register" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
                  <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />
                </motion.div>
              )}
            </AnimatePresence>

            <SocialAuth onSocialLogin={handleSocial} disabled={isLoading} />
          </div>

          {isAuthenticated && (
            <div className="flex mt-4 p-3 rounded-2xl bg-primary-fixed/40 border border-primary/30 items-center justify-between gap-3">
              <span className="font-body-sm text-xs text-on-surface font-medium truncate">
                Đang đăng nhập: {user?.name || user?.email}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <Link to="/studio/dossier" className="font-label-sm text-[11px] text-primary font-bold underline">Vào Hồ sơ</Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setFeedback({ type: 'info', message: 'Bạn đã đăng xuất khỏi tài khoản V-color.' });
                  }}
                  className="px-2.5 py-1 rounded-full bg-surface-container-lowest text-on-surface text-[11px] font-semibold border border-outline-variant/30"
                >
                  Đăng xuất
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
