import { useState } from 'react';
import { Spinner } from '../../../components/ui';

export function RegisterForm({ onSubmit, isLoading = false }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const clearErr = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const trimmedName = name.trim();
    if (trimmedName.length < 2 || trimmedName.length > 120) {
      nextErrors.name = 'Họ và tên phải từ 2 đến 120 ký tự.';
    }
    if (!email.trim() || !email.includes('@') || email.trim().length > 255) {
      nextErrors.email = 'Email chưa đúng định dạng hoặc vượt quá 255 ký tự.';
    }
    if (password.length < 6 || password.length > 100) {
      nextErrors.password = 'Mật khẩu phải từ 6 đến 100 ký tự.';
    }
    if (password !== confirmPassword) nextErrors.confirmPassword = 'Mật khẩu nhập lại không khớp.';
    if (!agreeTerms) nextErrors.agreeTerms = 'Bạn cần đồng ý Điều khoản dịch vụ.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    onSubmit?.({ name, email, password, confirmPassword, agreeTerms });
  };

  const inputClass = (hasErr) =>
    `w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface-container-low border text-on-surface font-body-sm text-sm placeholder:text-outline/70 focus-visible:outline-none focus-visible:ring-2 transition-all ${
      hasErr
        ? 'border-error focus-visible:ring-error/30'
        : 'border-outline-variant/40 focus-visible:border-primary focus-visible:ring-primary/25'
    }`;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      <div>
        <h2 className="font-headline-sm text-xl text-on-surface font-semibold">
          Tạo Tài Khoản V-color
        </h2>
        <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
          Miễn phí hoàn toàn — bắt đầu lưu trữ bảng màu cá nhân của bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="regName"
            className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1"
          >
            Họ và tên
          </label>
          <div className="relative">
            <span className="material-symbols-outlined text-[17px] text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              person
            </span>
            <input
              id="regName"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                clearErr('name');
              }}
              placeholder="Nguyễn Thảo Linh"
              aria-invalid={Boolean(errors.name)}
              className={inputClass(errors.name)}
            />
          </div>
          {errors.name && <p className="mt-1 text-[11px] text-error font-medium">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="regEmail"
            className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1"
          >
            Email
          </label>
          <div className="relative">
            <span className="material-symbols-outlined text-[17px] text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              mail
            </span>
            <input
              id="regEmail"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearErr('email');
              }}
              placeholder="thaolinh@gmail.com"
              aria-invalid={Boolean(errors.email)}
              className={inputClass(errors.email)}
            />
          </div>
          {errors.email && <p className="mt-1 text-[11px] text-error font-medium">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="regPassword"
            className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1"
          >
            Mật khẩu (≥ 6 ký tự)
          </label>
          <div className="relative">
            <span className="material-symbols-outlined text-[17px] text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              lock
            </span>
            <input
              id="regPassword"
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearErr('password');
              }}
              placeholder="••••••"
              aria-invalid={Boolean(errors.password)}
              className={`${inputClass(errors.password)} pr-9`}
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label="Hiện/ẩn mật khẩu"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span className="material-symbols-outlined text-[17px]">
                {showPass ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-[11px] text-error font-medium">{errors.password}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="regConfirmPassword"
            className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1"
          >
            Nhập lại mật khẩu
          </label>
          <div className="relative">
            <span className="material-symbols-outlined text-[17px] text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              verified_user
            </span>
            <input
              id="regConfirmPassword"
              type={showPass ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                clearErr('confirmPassword');
              }}
              placeholder="••••••"
              aria-invalid={Boolean(errors.confirmPassword)}
              className={inputClass(errors.confirmPassword)}
            />
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-[11px] text-error font-medium">{errors.confirmPassword}</p>
          )}
        </div>
      </div>

      <div>
        <label className="inline-flex items-start gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => {
              setAgreeTerms(e.target.checked);
              clearErr('agreeTerms');
            }}
            className="w-4 h-4 mt-0.5 rounded border-outline-variant text-primary accent-primary focus-visible:ring-2 focus-visible:ring-primary/40"
          />
          <span className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
            Tôi đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của V-color.
          </span>
        </label>
        {errors.agreeTerms && (
          <p className="mt-1 text-[11px] text-error font-medium">{errors.agreeTerms}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="taste-btn mt-1 w-full py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label-md text-[13px] uppercase tracking-wider font-bold shadow-md flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <Spinner size="sm" />
            <span>Đang tạo tài khoản...</span>
          </>
        ) : (
          <>
            <span>Đăng Ký Miễn Phí</span>
            <span className="material-symbols-outlined text-[18px]">person_add</span>
          </>
        )}
      </button>
    </form>
  );
}
