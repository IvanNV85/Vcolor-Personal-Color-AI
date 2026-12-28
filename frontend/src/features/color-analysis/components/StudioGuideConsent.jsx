const PHOTO_TIPS = [
  { icon: 'wb_sunny', text: 'Ánh sáng tự nhiên gần cửa sổ, tránh đèn vàng' },
  { icon: 'auto_fix_off', text: 'Tắt filter làm đẹp và hạn chế son phấn đậm' },
  { icon: 'face', text: 'Giữ mặt nhìn thẳng, thấy rõ vùng gò má & cổ' },
];

export function StudioGuideConsent({ hasConsent, onConsentChange }) {
  return (
    <div className="pt-4 border-t border-outline-variant/25 flex flex-col gap-3.5 text-left">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-[18px]">verified_user</span>
        <span className="font-label-md text-xs text-on-surface font-semibold uppercase tracking-wider">
          2. Lưu ý &amp; Xác nhận quét ảnh
        </span>
      </div>

      <ul className="flex flex-col gap-1.5 font-body-sm text-xs text-on-surface-variant">
        {PHOTO_TIPS.map((tip) => (
          <li key={tip.text} className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[15px] shrink-0">
              {tip.icon}
            </span>
            <span>{tip.text}</span>
          </li>
        ))}
      </ul>

      <label
        className={`p-3.5 rounded-2xl border cursor-pointer select-none flex items-start gap-2.5 transition-colors ${
          hasConsent
            ? 'bg-primary-fixed/35 border-primary/50'
            : 'bg-surface-container-lowest border-outline-variant/40 hover:border-primary/45'
        }`}
      >
        <input
          type="checkbox"
          checked={hasConsent}
          onChange={(e) => onConsentChange?.(e.target.checked)}
          className="w-4 h-4 mt-0.5 rounded border-outline-variant text-primary accent-primary shrink-0"
        />
        <span className="font-body-sm text-[11.5px] text-on-surface leading-relaxed">
          Tôi đồng ý cho V-color phân tích ảnh chân dung.{' '}
          <strong>Ảnh tự động xóa ngay sau khi trả kết quả</strong> (tuân thủ Luật Dữ liệu cá nhân 91/2025/QH15).
        </span>
      </label>
    </div>
  );
}
