import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSubscription } from './useSubscription';

export function PricingSection({ onSelectTier }) {
  const [billing, setBilling] = useState('monthly'); // 'monthly' | 'yearly'
  const { tier, upgradeTier } = useSubscription();

  const plusPrice = billing === 'yearly' ? '23.000đ' : '29.000đ';
  const proPrice = billing === 'yearly' ? '39.000đ' : '49.000đ';

  const handleChoose = (chosenTier) => {
    upgradeTier(chosenTier);
    onSelectTier?.(chosenTier);
  };

  return (
    <section
      id="subscriptionSection"
      className="w-full px-6 lg:px-12 py-20 bg-surface-container-low/50 border-t border-outline-variant/20"
    >
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block mb-2">
          Gói Thành Viên V-color
        </span>
        <h2 className="font-headline-lg text-3xl lg:text-4xl text-on-surface mb-4">
          Bắt Đầu Miễn Phí, Nâng Cấp Khi Bạn Sẵn Sàng
        </h2>
        <p className="font-body-md text-on-surface-variant mb-8">
          Chi phí chỉ bằng một ly trà sữa — mở khóa toàn bộ bảng màu 12 tiểu hệ và gợi ý mỹ phẩm cá
          nhân hóa.
        </p>

        {/* Billing Toggle */}
        <div className="inline-flex items-center p-1 rounded-full bg-surface-container border border-outline-variant/40">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`relative px-5 py-2 rounded-full font-label-md text-xs transition-colors ${
              billing === 'monthly'
                ? 'text-on-primary font-semibold'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {billing === 'monthly' && (
              <motion.span
                layoutId="pricingBillingPill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-primary shadow-xs"
              />
            )}
            <span className="relative z-10">Thanh toán tháng</span>
          </button>
          <button
            type="button"
            onClick={() => setBilling('yearly')}
            className={`relative px-5 py-2 rounded-full font-label-md text-xs transition-colors flex items-center gap-1.5 ${
              billing === 'yearly'
                ? 'text-on-primary font-semibold'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {billing === 'yearly' && (
              <motion.span
                layoutId="pricingBillingPill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-primary shadow-xs"
              />
            )}
            <span className="relative z-10">Thanh toán năm</span>
            <span className="relative z-10 px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-bold">
              -20%
            </span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Free Tier */}
        <div className="taste-card bg-surface-container-lowest rounded-3xl p-8 border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <span className="font-label-sm text-xs uppercase tracking-widest text-outline font-semibold">
              Cơ Bản
            </span>
            <h3 className="font-headline-md text-2xl text-on-surface mt-1 mb-2">Free</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-headline-lg text-4xl text-on-surface font-semibold">0đ</span>
              <span className="font-body-sm text-outline">/ mãi mãi</span>
            </div>
            <ul className="flex flex-col gap-3 font-body-sm text-sm text-on-surface-variant mb-8">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>3 lượt quét AI / ngày</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Xác định nhóm 4 mùa cơ bản</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Gợi ý 3 thỏi son phù hợp nhất</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Tạo Beauty Card chia sẻ</span>
              </li>
            </ul>
          </div>
          <Link
            to="/studio"
            onClick={() => handleChoose('free')}
            className="taste-btn w-full py-3 rounded-full border border-outline-variant/50 text-on-surface font-label-md text-xs uppercase tracking-wider font-semibold text-center hover:bg-surface-container-low"
          >
            {tier === 'free' ? 'Đang sử dụng' : 'Dùng miễn phí'}
          </Link>
        </div>

        {/* Plus Tier (Popular) */}
        <div className="taste-card bg-surface-container-lowest rounded-3xl p-8 border-2 border-primary shadow-xl flex flex-col justify-between relative">
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-on-primary font-label-sm text-[11px] uppercase tracking-widest font-bold shadow-sm">
            Phổ biến nhất
          </span>
          <div>
            <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">
              Nâng Cao
            </span>
            <h3 className="font-headline-md text-2xl text-on-surface mt-1 mb-2">V-color Plus</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-headline-lg text-4xl text-primary font-semibold">{plusPrice}</span>
              <span className="font-body-sm text-outline">/ tháng</span>
            </div>
            <ul className="flex flex-col gap-3 font-body-sm text-sm text-on-surface-variant mb-8">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Quét Studio AI không giới hạn</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Chi tiết 12 tiểu hệ sắc ký &amp; Kim loại hợp</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Mở khóa toàn bộ bộ lọc mỹ phẩm 100k–300k</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Lưu lịch sử phân tích &amp; Beauty Card HD</span>
              </li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => handleChoose('plus')}
            className="taste-btn w-full py-3.5 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-bold shadow-md hover:bg-primary/90"
          >
            {tier === 'plus' ? 'Đang dùng gói Plus' : 'Chọn gói Plus'}
          </button>
        </div>

        {/* Pro Tier */}
        <div className="taste-card bg-surface-container-lowest rounded-3xl p-8 border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <span className="font-label-sm text-xs uppercase tracking-widest text-outline font-semibold">
              Toàn Diện
            </span>
            <h3 className="font-headline-md text-2xl text-on-surface mt-1 mb-2">V-color Pro</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-headline-lg text-4xl text-on-surface font-semibold">{proPrice}</span>
              <span className="font-body-sm text-outline">/ tháng</span>
            </div>
            <ul className="flex flex-col gap-3 font-body-sm text-sm text-on-surface-variant mb-8">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Mọi quyền lợi của V-color Plus</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>So sánh nhiều gương mặt cho stylist/bạn bè</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Gợi ý phối đồ &amp; màu tóc theo mùa</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">check</span>
                <span>Ưu tiên trải nghiệm tính năng thử màu mới</span>
              </li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => handleChoose('pro')}
            className="taste-btn w-full py-3 rounded-full bg-surface-container text-on-surface font-label-md text-xs uppercase tracking-wider font-semibold hover:bg-secondary-container"
          >
            {tier === 'pro' ? 'Đang dùng gói Pro' : 'Chọn gói Pro'}
          </button>
        </div>
      </div>
    </section>
  );
}
