import { Link } from 'react-router-dom';

const SEASON_DOTS = [
  { label: 'Xuân', color: '#F8B195' },
  { label: 'Hạ', color: '#DDA7A5' },
  { label: 'Thu', color: '#B85B35' },
  { label: 'Đông', color: '#880E25' },
];

const EXPLORE_LINKS = [
  { label: 'Studio AI', to: '/studio' },
  { label: 'Trợ lý Mỹ phẩm', to: '/cosmetics' },
  { label: 'Hồ sơ & Beauty Card', to: '/dossier' },
  { label: 'Bảng màu 4 mùa', to: '/#seasonsSection' },
];

const SUPPORT_LINKS = [
  { label: 'Cách hoạt động', to: '/#seasonsSection' },
  { label: 'Gói thành viên', to: '/#subscriptionSection' },
  { label: 'Hỏi đáp (FAQ)', to: '/#faqSection' },
  { label: 'Góp ý nhanh', to: '/#surveySection' },
];

export function Footer() {
  return (
    <footer className="w-full bg-surface-container-low text-on-surface-variant border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/assets/icons/vcolor-logo.svg"
                alt="V-color Logo"
                className="h-8 w-auto object-contain transition-transform group-hover:scale-105 duration-300"
              />
              <div className="flex flex-col">
                <span className="font-headline-sm text-xl text-primary font-semibold leading-none">
                  V-color
                </span>
                <span className="font-label-sm text-[10px] text-outline tracking-widest uppercase mt-1">
                  Personal Color AI
                </span>
              </div>
            </Link>

            <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed max-w-xs">
              Tìm đúng tone da, chọn đúng màu son và mỹ phẩm hợp gu chỉ trong 30 giây.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {SEASON_DOTS.map((dot) => (
                <span
                  key={dot.label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest border border-outline-variant/25 text-[11px] font-label-sm text-on-surface-variant"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/10"
                    style={{ backgroundColor: dot.color }}
                  />
                  <span>{dot.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="font-label-md text-xs tracking-widest text-primary uppercase font-semibold">
              Khám phá
            </h4>
            <ul className="flex flex-col gap-2.5 font-body-sm text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-on-surface transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="font-label-md text-xs tracking-widest text-primary uppercase font-semibold">
              Hỗ trợ
            </h4>
            <ul className="flex flex-col gap-2.5 font-body-sm text-sm">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-on-surface transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience CTA Column */}
          <div className="lg:col-span-3 flex flex-col items-start gap-3">
            <h4 className="font-label-md text-xs tracking-widest text-primary uppercase font-semibold">
              Trải nghiệm
            </h4>
            <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
              Thử quét ảnh chân dung hoặc chọn mẫu có sẵn để nhận bảng màu và gợi ý son ngay.
            </p>
            <Link
              to="/studio"
              className="taste-btn mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold shadow-sm hover:bg-primary/90"
            >
              <span className="material-symbols-outlined text-[16px]">auto_fix_high</span>
              <span>Quét ảnh AI</span>
            </Link>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-body-sm text-xs text-outline">
          <span>© 2026 V-color — Personal Color AI.</span>
          <div className="flex items-center gap-5">
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-on-surface transition-colors"
            >
              TikTok
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-on-surface transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-on-surface transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
