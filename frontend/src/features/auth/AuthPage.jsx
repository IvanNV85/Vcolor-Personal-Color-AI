import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { MainLayout } from '../../components/layout';
import { useAuth } from './AuthContext';

export function AuthPage() {
  const { user, isAuthenticated, login, register, socialLogin, logout } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const redirectParam = searchParams.get('redirect') || '';
  const cleanRedirect = redirectParam.replace('.html', '');
  const safeRedirect = ['dossier', 'cosmetics', 'studio'].includes(cleanRedirect)
    ? `/${cleanRedirect}`
    : null;

  const [mode, setMode] = useState(initialMode);
  const [feedback, setFeedback] = useState(() => {
    if (!safeRedirect) return null;
    const labelMap = {
      '/dossier': 'Hồ sơ Sắc diện',
      '/cosmetics': 'Trợ lý Mỹ phẩm',
      '/studio': 'Studio AI',
    };
    return {
      type: 'info',
      message: `Vui lòng đăng nhập hoặc đăng ký để xem ${labelMap[safeRedirect]}.`,
    };
  });

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regAgreeTerms, setRegAgreeTerms] = useState(true);
  const [showRegPass, setShowRegPass] = useState(false);
  const [showRegConfirmPass, setShowRegConfirmPass] = useState(false);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setFeedback(null);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const res = login({ email: loginEmail, password: loginPassword });
    if (!res.ok) {
      setFeedback({ type: 'error', message: res.error });
      return;
    }
    setFeedback({
      type: 'success',
      message: `Đăng nhập thành công! Chào mừng ${res.user.name}, đang chuyển trang...`,
    });
    setTimeout(() => navigate(safeRedirect || '/dossier'), 600);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const res = register({
      name: regName,
      email: regEmail,
      password: regPassword,
      confirmPassword: regConfirmPassword,
      agreeTerms: regAgreeTerms,
    });
    if (!res.ok) {
      setFeedback({ type: 'error', message: res.error });
      return;
    }
    setFeedback({
      type: 'success',
      message: `Tạo tài khoản thành công cho ${res.user.name}! Đang chuyển trang...`,
    });
    setTimeout(() => navigate(safeRedirect || '/studio'), 650);
  };

  const handleDemoLogin = () => {
    setLoginEmail('demo@vcolor.vn');
    setLoginPassword('vcolor123');
    setFeedback({
      type: 'info',
      message: 'Đã điền tài khoản trải nghiệm nhanh. Nhấn "Đăng Nhập" để tiếp tục.',
    });
  };

  const handleForgotPassword = () => {
    if (loginEmail.trim().includes('@')) {
      setFeedback({
        type: 'info',
        message: `Hướng dẫn đặt lại mật khẩu đã được gửi tới ${loginEmail.trim()} (chế độ demo).`,
      });
    } else {
      setFeedback({
        type: 'info',
        message: 'Vui lòng nhập email của bạn vào ô phía trên rồi bấm "Quên mật khẩu?".',
      });
    }
  };

  const handleSocialLogin = (provider) => {
    socialLogin(provider);
    setFeedback({
      type: 'success',
      message: `Đăng nhập nhanh qua ${provider} thành công! Đang chuyển trang...`,
    });
    setTimeout(() => navigate(safeRedirect || '/dossier'), 600);
  };

  const feedbackStyle =
    feedback?.type === 'error'
      ? 'bg-error-container text-on-error-container border-error/30'
      : feedback?.type === 'success'
      ? 'bg-primary-fixed/60 text-on-primary-fixed border-primary/40'
      : 'bg-surface-container text-on-surface border-outline-variant/40';

  const feedbackIcon =
    feedback?.type === 'error' ? 'error' : feedback?.type === 'success' ? 'check_circle' : 'info';

  return (
    <MainLayout mainClassName="flex items-center justify-center relative py-10 px-margin-mobile md:px-margin">
      <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-primary-fixed-dim/20 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/6 w-96 h-96 rounded-full bg-secondary-container/40 blur-3xl pointer-events-none -z-10" />

      <div
        className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        data-enter
      >
        {/* Left Editorial Showcase Panel */}
        <div className="lg:col-span-5 hidden lg:flex flex-col justify-between p-8 rounded-3xl bg-gradient-to-br from-surface-container-low via-surface to-primary-fixed/40 border border-outline-variant/30 shadow-sm relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant/30 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold">
                Thành Viên V-color
              </span>
            </div>

            <h1 className="font-headline-lg text-3xl text-on-surface leading-tight mb-4">
              Lưu Trữ Bảng Màu <br />
              <span className="italic font-normal text-primary">Độc Bản Của Riêng Bạn</span>
            </h1>

            <p className="font-body-sm text-[13px] text-on-surface-variant leading-relaxed mb-8">
              Đăng nhập hoặc tạo tài khoản miễn phí để lưu hồ sơ sắc diện, đồng bộ kết quả quét Skin
              Lens AI và nhận gợi ý mỹ phẩm chuẩn tone da.
            </p>

            <ul className="flex flex-col gap-3.5 text-[13px] font-body-sm text-on-surface">
              <li className="flex items-start gap-2.5">
                <span
                  className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  palette
                </span>
                <span>
                  Lưu trữ vĩnh viễn <strong>Bảng màu 4 mùa &amp; 12 tiểu hệ</strong> của bạn.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  auto_awesome
                </span>
                <span>
                  Đồng bộ ảnh chân dung &amp; kết quả phân tích từ <strong>Studio AI</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  shopping_bag
                </span>
                <span>
                  Lưu danh sách son môi, phấn má yêu thích từ <strong>12.000+ sản phẩm</strong>.
                </span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 pt-6 mt-8 border-t border-outline-variant/30">
            <span className="font-label-sm text-[10px] uppercase tracking-widest text-outline block mb-2.5">
              Dải sắc độ đặc trưng V-color
            </span>
            <div className="flex items-center gap-2">
              {[
                { color: '#F8B195', title: 'Spring Peach' },
                { color: '#DDA7A5', title: 'Summer Rose' },
                { color: '#B85B35', title: 'Autumn Terracotta' },
                { color: '#D48C46', title: 'Warm Amber' },
                { color: '#880E25', title: 'Winter Ruby' },
              ].map((sw) => (
                <span
                  key={sw.title}
                  className="w-8 h-8 rounded-full shadow-sm ring-2 ring-white"
                  style={{ backgroundColor: sw.color }}
                  title={sw.title}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Interactive Auth Card */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl border border-outline-variant/30 shadow-xl p-6 sm:p-10 flex flex-col justify-between">
          <div>
            {/* Mode Switcher Tabs */}
            <div
              className="flex items-center p-1 rounded-full bg-surface-container-low border border-outline-variant/30 mb-8"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => switchMode('login')}
                className={`taste-btn flex-1 py-2.5 rounded-full font-label-md text-[13px] font-semibold ${
                  mode === 'login'
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Đăng Nhập
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => switchMode('register')}
                className={`taste-btn flex-1 py-2.5 rounded-full font-label-md text-[13px] font-semibold ${
                  mode === 'register'
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Đăng Ký Tài Khoản
              </button>
            </div>

            {feedback && (
              <div
                className={`flex mb-5 p-3.5 px-4 rounded-2xl border text-[13px] font-body-sm items-center gap-2.5 ${feedbackStyle}`}
                role="alert"
              >
                <span className="material-symbols-outlined text-[19px] shrink-0">
                  {feedbackIcon}
                </span>
                <span className="flex-1">{feedback.message}</span>
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4" noValidate>
                <div className="mb-1">
                  <h2 className="font-headline-sm text-2xl text-on-surface font-semibold">
                    Chào Mừng Trở Lại
                  </h2>
                  <p className="font-body-sm text-[13px] text-on-surface-variant mt-0.5">
                    Nhập email và mật khẩu để truy cập hồ sơ sắc diện của bạn.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="loginEmail"
                    className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1.5"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined text-[18px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                      mail
                    </span>
                    <input
                      id="loginEmail"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="vd: thaolinh@gmail.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-[14px] placeholder:text-outline/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="loginPassword"
                      className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold"
                    >
                      Mật khẩu
                    </label>
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="font-label-sm text-[11px] text-primary hover:underline font-semibold"
                    >
                      Quên mật khẩu?
                    </button>
                  </div>
                  <div className="relative">
                    <span className="material-symbols-outlined text-[18px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                      lock
                    </span>
                    <input
                      id="loginPassword"
                      type={showLoginPass ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Nhập mật khẩu của bạn"
                      className="w-full pl-10 pr-11 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-[14px] placeholder:text-outline/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPass((v) => !v)}
                      aria-label="Hiện/ẩn mật khẩu"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {showLoginPass ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 rounded border-outline-variant text-primary accent-primary"
                    />
                    <span className="font-body-sm text-[13px] text-on-surface-variant">
                      Ghi nhớ đăng nhập
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="font-label-sm text-[12px] text-primary hover:underline font-semibold"
                  >
                    Dùng tài khoản trải nghiệm nhanh
                  </button>
                </div>

                <button
                  type="submit"
                  className="taste-btn mt-2 w-full py-3.5 rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-md text-[13px] uppercase tracking-wider font-bold shadow-md flex items-center justify-center gap-2"
                >
                  <span>Đăng Nhập</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4" noValidate>
                <div className="mb-1">
                  <h2 className="font-headline-sm text-2xl text-on-surface font-semibold">
                    Tạo Tài Khoản V-color
                  </h2>
                  <p className="font-body-sm text-[13px] text-on-surface-variant mt-0.5">
                    Miễn phí hoàn toàn — bắt đầu lưu trữ bảng màu cá nhân của bạn.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="regName"
                    className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1.5"
                  >
                    Họ và tên
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined text-[18px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                      person
                    </span>
                    <input
                      id="regName"
                      type="text"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="vd: Nguyễn Thảo Linh"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-[14px] placeholder:text-outline/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="regEmail"
                    className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1.5"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined text-[18px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                      mail
                    </span>
                    <input
                      id="regEmail"
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="vd: thaolinh@gmail.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-[14px] placeholder:text-outline/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="regPassword"
                      className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1.5"
                    >
                      Mật khẩu (tối thiểu 6 ký tự)
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined text-[18px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        lock
                      </span>
                      <input
                        id="regPassword"
                        type={showRegPass ? 'text' : 'password'}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••"
                        className="w-full pl-10 pr-10 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-[14px] placeholder:text-outline/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPass((v) => !v)}
                        aria-label="Hiện/ẩn mật khẩu"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {showRegPass ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="regConfirmPassword"
                      className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1.5"
                    >
                      Nhập lại mật khẩu
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined text-[18px] text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        verified_user
                      </span>
                      <input
                        id="regConfirmPassword"
                        type={showRegConfirmPass ? 'text' : 'password'}
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="••••••"
                        className="w-full pl-10 pr-10 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-[14px] placeholder:text-outline/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegConfirmPass((v) => !v)}
                        aria-label="Hiện/ẩn mật khẩu"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {showRegConfirmPass ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <label className="inline-flex items-start gap-2 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    checked={regAgreeTerms}
                    onChange={(e) => setRegAgreeTerms(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-outline-variant text-primary accent-primary"
                  />
                  <span className="font-body-sm text-[12px] text-on-surface-variant leading-relaxed">
                    Tôi đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của V-color.
                  </span>
                </label>

                <button
                  type="submit"
                  className="taste-btn mt-2 w-full py-3.5 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label-md text-[13px] uppercase tracking-wider font-bold shadow-md flex items-center justify-center gap-2"
                >
                  <span>Đăng Ký Miễn Phí</span>
                  <span className="material-symbols-outlined text-[18px]">person_add</span>
                </button>
              </form>
            )}

            {/* Social Divider */}
            <div className="relative my-6 flex items-center justify-center">
              <div className="border-t border-outline-variant/30 w-full" />
              <span className="bg-surface-container-lowest px-3 font-label-sm text-[11px] uppercase tracking-wider text-outline shrink-0">
                Hoặc tiếp tục với
              </span>
              <div className="border-t border-outline-variant/30 w-full" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className="taste-btn py-2.5 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 font-label-md text-[13px] text-on-surface font-semibold flex items-center justify-center gap-2"
              >
                <span className="w-4 h-4 rounded-full bg-primary/15 text-primary flex items-center justify-center text-[11px] font-bold">
                  G
                </span>
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('Facebook')}
                className="taste-btn py-2.5 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 font-label-md text-[13px] text-on-surface font-semibold flex items-center justify-center gap-2"
              >
                <span className="w-4 h-4 rounded-full bg-primary/15 text-primary flex items-center justify-center text-[11px] font-bold">
                  f
                </span>
                <span>Facebook</span>
              </button>
            </div>
          </div>

          {isAuthenticated && (
            <div className="flex mt-6 p-3.5 rounded-2xl bg-primary-fixed/40 border border-primary/30 items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="material-symbols-outlined text-primary text-[20px] shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified_user
                </span>
                <span className="font-body-sm text-[12px] text-on-surface font-medium truncate">
                  Đang đăng nhập: {user?.name || user?.email}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link to="/dossier" className="font-label-sm text-[11px] text-primary font-bold underline">
                  Vào Hồ sơ
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setFeedback({ type: 'info', message: 'Bạn đã đăng xuất khỏi tài khoản V-color.' });
                  }}
                  className="px-2.5 py-1 rounded-full bg-surface-container-lowest text-on-surface text-[11px] font-label-sm font-semibold border border-outline-variant/30 hover:bg-surface-container"
                >
                  Đăng xuất
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
