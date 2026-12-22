const SWATCHES = [
  { color: '#F8B195', title: 'Spring Peach' },
  { color: '#DDA7A5', title: 'Summer Rose' },
  { color: '#B85B35', title: 'Autumn Terracotta' },
  { color: '#D48C46', title: 'Warm Amber' },
  { color: '#880E25', title: 'Winter Ruby' },
];

export function AuthShowcase() {
  return (
    <div className="lg:col-span-5 hidden lg:flex flex-col justify-between p-7 rounded-3xl border border-outline-variant/30 shadow-sm relative overflow-hidden">
      <img
        src="/assets/images/auth-showcase-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-surface/90 via-surface/75 to-surface/45 backdrop-blur-[1px]" />

      <div className="relative z-10">
        <h1 className="font-headline-lg text-3xl text-on-surface leading-tight mb-3">
          Lưu Trữ Bảng Màu <br />
          <span className="italic font-normal text-primary">Độc Bản Của Riêng Bạn</span>
        </h1>

        <p className="font-body-sm text-[13px] text-on-surface-variant leading-relaxed mb-6">
          Đăng nhập hoặc tạo tài khoản miễn phí để lưu hồ sơ sắc diện, đồng bộ kết quả quét Skin
          Lens AI và nhận gợi ý mỹ phẩm chuẩn tone da.
        </p>

        <ul className="flex flex-col gap-3 text-[13px] font-body-sm text-on-surface">
          <li className="flex items-start gap-2.5">
            <span
              className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              palette
            </span>
            <span>
              Lưu trữ <strong>Bảng màu 4 mùa &amp; 12 tiểu hệ</strong> của bạn.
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

      <div className="relative z-10 pt-5 mt-6 border-t border-outline-variant/30">
        <span className="font-label-sm text-[10px] uppercase tracking-widest text-outline block mb-2.5">
          Dải sắc độ đặc trưng V-color
        </span>
        <div className="flex items-center gap-2">
          {SWATCHES.map((sw) => (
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
  );
}
