import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="w-full bg-surface-container-low text-on-surface-variant border-t border-outline-variant/20">
      <div className="w-full px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter mb-14">
          <div className="lg:col-span-4 flex flex-col items-start pr-space-lg">
            <span className="font-headline-md text-2xl text-primary mb-space-xs font-semibold">
              V-color
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-space-md max-w-sm">
              Nền tảng phân tích sắc diện cá nhân chuẩn xác kết hợp trí tuệ quang phổ nhân tạo, nâng
              tầm nghi thức làm đẹp và định hình bảng màu độc bản cho mỗi người phụ nữ.
            </p>
            <div className="flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-[12px] border border-outline-variant/20">
              <span className="material-symbols-outlined text-primary text-[16px]">
                auto_awesome
              </span>
              <span>AI Skin Lab Spectral Engine v3.4</span>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col">
            <h4 className="font-label-md text-label-md tracking-widest text-primary uppercase mb-space-md font-semibold">
              Hệ Mùa Cá Nhân
            </h4>
            <ul className="flex flex-col gap-2.5 font-body-sm text-body-sm">
              <li>
                <Link
                  className="hover:text-on-surface transition-colors flex items-center justify-between group"
                  to="/studio"
                >
                  <span>Xuân Ấm Áp (Spring Warm)</span>
                  <span className="font-label-sm text-[11px] text-outline opacity-0 group-hover:opacity-100 transition-opacity">
                    Radiant
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-on-surface transition-colors flex items-center justify-between group"
                  to="/studio"
                >
                  <span>Hạ Tinh Tế (Summer Cool)</span>
                  <span className="font-label-sm text-[11px] text-outline opacity-0 group-hover:opacity-100 transition-opacity">
                    Ethereal
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-on-surface transition-colors flex items-center justify-between group"
                  to="/dossier"
                >
                  <span>Thu Trầm Ấm (Autumn Warm)</span>
                  <span className="font-label-sm text-[11px] text-outline opacity-0 group-hover:opacity-100 transition-opacity">
                    Velvet
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-on-surface transition-colors flex items-center justify-between group"
                  to="/studio"
                >
                  <span>Đông Sang Trọng (Winter Cool)</span>
                  <span className="font-label-sm text-[11px] text-outline opacity-0 group-hover:opacity-100 transition-opacity">
                    Couture
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col">
            <h4 className="font-label-md text-label-md tracking-widest text-primary uppercase mb-space-md font-semibold">
              Dịch Vụ &amp; Trải Nghiệm
            </h4>
            <ul className="flex flex-col gap-2.5 font-body-sm text-body-sm">
              <li>
                <Link className="hover:text-on-surface transition-colors" to="/studio">
                  Draping Ảo Trực Tiếp
                </Link>
              </li>
              <li>
                <Link className="hover:text-on-surface transition-colors" to="/cosmetics">
                  Tra Cứu Tone Son Chuẩn
                </Link>
              </li>
              <li>
                <Link className="hover:text-on-surface transition-colors" to="/cosmetics">
                  Hòa Sắc Phấn Má &amp; Nền
                </Link>
              </li>
              <li>
                <Link className="hover:text-on-surface transition-colors" to="/dossier">
                  Báo Cáo Sắc Ký Riêng
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col">
            <h4 className="font-label-md text-label-md tracking-widest text-primary uppercase mb-space-xs font-semibold">
              Bản Tin Sắc Điệu
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
              Nhận bí quyết phối màu trang phục và bộ sưu tập mỹ phẩm hợp mùa hàng tuần.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email của bạn..."
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="taste-btn px-4 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider shrink-0"
              >
                Gửi
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 font-body-sm text-xs text-primary">
                Cảm ơn bạn đã đăng ký bản tin V-color!
              </p>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-body-sm text-xs text-outline">
          <span>© 2026 V-color — Personal Color AI. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <span>Phiên bản MVP 3.4</span>
            <span>Bảo mật hình ảnh 100%</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
