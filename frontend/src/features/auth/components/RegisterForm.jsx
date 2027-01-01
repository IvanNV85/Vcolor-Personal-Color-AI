import { useState } from 'react';
import { Spinner } from '../../../components/ui';

export function RegisterForm({ onSubmit, isLoading = false }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const trimmedName = form.name.trim();
    if (trimmedName.length < 2 || trimmedName.length > 120) {
      nextErrors.name = 'Họ và tên phải từ 2 đến 120 ký tự.';
    }
    if (!form.email.trim() || !form.email.includes('@') || form.email.trim().length > 255) {
      nextErrors.email = 'Email chưa đúng định dạng hoặc vượt quá 255 ký tự.';
    }
    if (form.password.length < 6 || form.password.length > 100) {
      nextErrors.password = 'Mật khẩu phải từ 6 đến 100 ký tự.';
    }
    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Mật khẩu nhập lại không khớp.';
    }
    if (!agreeTerms) nextErrors.agreeTerms = 'Bạn cần đồng ý Điều khoản dịch vụ.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    onSubmit?.({ ...form, agreeTerms });
  };

  const fields = [
    {
      id: 'regName',
      key: 'name',
      label: 'Họ và tên',
      type: 'text',
      icon: 'person',
      placeholder: 'Nguyễn Thảo Linh',
    },
    {
      id: 'regEmail',
      key: 'email',
      label: 'Email',
      type: 'email',
      icon: 'mail',
      placeholder: 'thaolinh@gmail.com',
    },
    {
      id: 'regPassword',
      key: 'password',
      label: 'Mật khẩu (≥ 6 ký tự)',
      type: showPass ? 'text' : 'password',
      icon: 'lock',
      placeholder: '••••••',
      isVisible: showPass,
      onToggle: () => setShowPass((v) => !v),
    },
    {
      id: 'regConfirmPassword',
      key: 'confirmPassword',
      label: 'Nhập lại mật khẩu',
      type: showConfirmPass ? 'text' : 'password',
      icon: 'verified_user',
      placeholder: '••••••',
      isVisible: showConfirmPass,
      onToggle: () => setShowConfirmPass((v) => !v),
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2.5" noValidate>
      <div>
        <h2 className="font-headline-sm text-xl text-on-surface font-semibold">
          Tạo Tài Khoản V-color
        </h2>
        <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
          Miễn phí hoàn toàn — bắt đầu lưu trữ bảng màu cá nhân của bạn.
        </p>
      </div>

      {fields.map((field) => {
        const err = errors[field.key];
        return (
          <div key={field.key}>
            <label
              htmlFor={field.id}
              className="font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold block mb-1"
            >
              {field.label}
            </label>
            <div className="relative">
              <span className="material-symbols-outlined text-[17px] text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                {field.icon}
              </span>
              <input
                id={field.id}
                type={field.type}
                value={form[field.key]}
                onChange={(e) => updateField(field.key, e.target.value)}
                placeholder={field.placeholder}
                aria-invalid={Boolean(err)}
                className={`w-full pl-9 ${
                  field.onToggle ? 'pr-9' : 'pr-3'
                } py-2 rounded-xl bg-surface-container-low border text-on-surface font-body-sm text-sm placeholder:text-outline/70 focus-visible:outline-none focus-visible:ring-2 transition-all ${
                  err
                    ? 'border-error focus-visible:ring-error/30'
                    : 'border-outline-variant/40 focus-visible:border-primary focus-visible:ring-primary/25'
                }`}
              />
              {field.onToggle && (
                <button
                  type="button"
                  onClick={field.onToggle}
                  aria-label={`Hiện/ẩn ${field.label.toLowerCase()}`}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <span className="material-symbols-outlined text-[17px]">
                    {field.isVisible ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              )}
            </div>
            {err && <p className="mt-1 text-[11px] text-error font-medium">{err}</p>}
          </div>
        );
      })}

      <div>
        <label className="inline-flex items-start gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => {
              setAgreeTerms(e.target.checked);
              if (errors.agreeTerms) setErrors((prev) => ({ ...prev, agreeTerms: '' }));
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
        className="taste-btn mt-0.5 w-full py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label-md text-[13px] uppercase tracking-wider font-bold shadow-md flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-60"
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
