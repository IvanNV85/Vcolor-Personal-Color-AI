const PHOTO_TIPS = [
  'Chụp dưới ánh sáng tự nhiên ban ngày (gần cửa sổ), tránh đèn vàng hoặc ngược sáng.',
  'Tắt bộ lọc làm đẹp (filter), hạn chế trang điểm đậm hoặc màu son quá chói.',
  'Giữ gương mặt thẳng, thấy rõ vùng da gò má và cổ để AI tách đúng Skin Tone & Undertone.',
];

export function StudioGuideConsent({ hasConsent, onConsentChange }) {
  return (
    <div className="w-full p-space-md rounded-2xl bg-surface-container-low border border-outline-variant/30 text-left flex flex-col gap-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-primary text-[18px]">wb_sunny</span>
          <span className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wider">
            Hướng dẫn chụp ảnh chuẩn xác
          </span>
        </div>
        <ul className="flex flex-col gap-1.5 font-body-sm text-xs text-on-surface-variant">
          {PHOTO_TIPS.map((tip) => (
            <li key={tip} className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-[15px] shrink-0 mt-0.5">
                check_circle
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <label
        className={`p-3.5 rounded-xl border cursor-pointer select-none flex items-start gap-3 transition-colors ${
          hasConsent
            ? 'bg-primary-fixed/25 border-primary/40'
            : 'bg-surface-container-lowest border-outline-variant/40 hover:border-primary/40'
        }`}
      >
        <input
          type="checkbox"
          checked={hasConsent}
          onChange={(e) => onConsentChange?.(e.target.checked)}
          className="w-4 h-4 mt-0.5 rounded border-outline-variant text-primary accent-primary shrink-0"
        />
        <span className="font-body-sm text-xs text-on-surface leading-relaxed">
          Tôi đồng ý cho V-color phân tích ảnh chân dung (dữ liệu sinh trắc học).{' '}
          <strong>Ảnh tự động xóa ngay sau khi trả kết quả</strong> và không dùng cho mục đích
          quảng cáo (tuân thủ Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15).
        </span>
      </label>
    </div>
  );
}
