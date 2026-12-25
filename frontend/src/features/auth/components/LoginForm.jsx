import { useState } from 'react';
import { Spinner } from '../../../components/ui';

export function LoginForm({ onSubmit, onFeedback, isLoading = false }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Email chưa đúng định dạng.';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Mật khẩu cần tối thiểu 6 ký tự.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    onSubmit?.({ email, password });
  };

  const handleDemo = () => {
    setEmail('demo@vcolor.vn');
    setPassword('vcolor123');
    setErrors({});
    onFeedback?.({
      type: 'info',
      message: 'Đã điền tài khoản trải nghiệm nhanh. Nhấn "Đăng Nhập" để tiếp tục.',
    });
  };

  const handleForgot = () => {
    if (email.trim().includes('@')) {
      onFeedback?.({
        type: 'info',
        message: `Hướng dẫn đặt lại mật khẩu đã được gửi tới ${email.trim()} (chế độ demo).`,
      });
    } else {
      setErrors({ email: 'Vui lòng nhập email trước khi bấm Quên mật khẩu.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      <div>
        <h2 className="font-headline-sm text-xl text-on-surface font-semibold">Chào Mừng Trở Lại</h2>
        <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
          Nhập email và mật khẩu để truy cập hồ sơ sắc diện của bạn.
        </p>
      </div>

      <div>
        <label
          htmlFor="loginEmail"
          className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1"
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
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
            }}
            placeholder="vd: thaolinh@gmail.com"
            aria-invalid={Boolean(errors.email)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border text-on-surface font-body-sm text-sm placeholder:text-outline/70 focus-visible:outline-none focus-visible:ring-2 transition-all ${
              errors.email
                ? 'border-error focus-visible:ring-error/30'
                : 'border-outline-variant/40 focus-visible:border-primary focus-visible:ring-primary/25'
            }`}
          />
        </div>
        {errors.email && <p className="mt-1 text-[11px] text-error font-medium">{errors.email}</p>}
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label
            htmlFor="loginPassword"
            className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold"
          >
            Mật khẩu
          </label>
          <button
            type="button"
            onClick={handleForgot}
            className="font-label-sm text-[11px] text-primary hover:underline font-semibold rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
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
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            placeholder="Nhập mật khẩu của bạn"
            aria-invalid={Boolean(errors.password)}
            className={`w-full pl-10 pr-11 py-2.5 rounded-xl bg-surface-container-low border text-on-surface font-body-sm text-sm placeholder:text-outline/70 focus-visible:outline-none focus-visible:ring-2 transition-all ${
              errors.password
                ? 'border-error focus-visible:ring-error/30'
                : 'border-outline-variant/40 focus-visible:border-primary focus-visible:ring-primary/25'
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPass((v) => !v)}
            aria-label="Hiện/ẩn mật khẩu"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="material-symbols-outlined text-[18px]">
              {showPass ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        </div>
        {errors.password && (
          <p className="mt-1 text-[11px] text-error font-medium">{errors.password}</p>
        )}
      </div>

      <div className="flex items-center justify-between pt-0.5 text-xs">
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 rounded border-outline-variant text-primary accent-primary focus-visible:ring-2 focus-visible:ring-primary/40"
          />
          <span className="font-body-sm text-on-surface-variant">Ghi nhớ đăng nhập</span>
        </label>
        <button
          type="button"
          onClick={handleDemo}
          className="font-label-sm text-primary hover:underline font-semibold rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          Dùng tài khoản demo
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="taste-btn mt-1 w-full py-3 rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-md text-[13px] uppercase tracking-wider font-bold shadow-md flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <Spinner size="sm" />
            <span>Đang xử lý...</span>
          </>
        ) : (
          <>
            <span>Đăng Nhập</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </>
        )}
      </button>
    </form>
  );
}
