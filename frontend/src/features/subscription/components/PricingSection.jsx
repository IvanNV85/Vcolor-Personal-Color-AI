import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSubscription } from '../hooks/useSubscription';
import { PRICING_TIERS } from '../data/pricingData';

export function PricingSection({ onSelectTier }) {
  const [billing, setBilling] = useState('monthly'); // 'monthly' | 'annual'
  const { tier, upgradeTier } = useSubscription();

  const handleChoose = (tierId) => {
    const resolvedTier = tierId === 'premium' && billing === 'annual' ? 'annual' : tierId;
    upgradeTier(resolvedTier);
    onSelectTier?.(resolvedTier);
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
          Bắt Đầu Miễn Phí, Nâng Cấp Theo Nhu Cầu
        </h2>
        <p className="font-body-md text-on-surface-variant mb-8">
          Trả theo từng lượt 49.000₫ hoặc chọn gói tháng/năm để lưu hồ sơ và tủ mỹ phẩm dài hạn.
        </p>

        <div className="inline-flex items-center p-1 rounded-full bg-surface-container border border-outline-variant/40">
          {[
            { id: 'monthly', label: 'Theo tháng' },
            { id: 'annual', label: 'Gói năm', badge: '-66,4%' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setBilling(opt.id)}
              className={`relative px-5 py-2 rounded-full font-label-md text-xs transition-colors flex items-center gap-1.5 ${
                billing === opt.id
                  ? 'text-on-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {billing === opt.id && (
                <motion.span
                  layoutId="pricingBillingPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-primary shadow-xs"
                />
              )}
              <span className="relative z-10">{opt.label}</span>
              {opt.badge && (
                <span className="relative z-10 px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-bold">
                  {opt.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_TIERS.map((item) => {
          const isPremium = item.id === 'premium';
          const price = isPremium
            ? billing === 'annual'
              ? item.annualPrice
              : item.monthlyPrice
            : item.price;
          const unit = isPremium ? (billing === 'annual' ? '/ năm' : '/ tháng') : item.unit;
          const isCurrent =
            tier === item.id || (isPremium && billing === 'annual' && tier === 'annual');

          return (
            <div
              key={item.id}
              className={`taste-card rounded-3xl bg-surface-container-lowest p-8 flex flex-col justify-between relative ${
                item.popular
                  ? 'border-2 border-primary shadow-xl'
                  : 'border border-outline-variant/30'
              }`}
            >
              {item.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-on-primary font-label-sm text-[11px] uppercase tracking-widest font-bold shadow-sm">
                  Phổ biến
                </span>
              )}
              <div>
                <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">
                  {item.badge}
                </span>
                <h3 className="font-headline-md text-2xl text-on-surface mt-1 mb-2">{item.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="font-headline-lg text-4xl text-primary font-semibold">
                    {price}
                  </span>
                  <span className="font-body-sm text-outline">{unit}</span>
                </div>
                <ul className="flex flex-col gap-3 font-body-sm text-sm text-on-surface-variant mb-8">
                  {item.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-[18px] shrink-0">
                        check
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => handleChoose(item.id)}
                className={`taste-btn w-full py-3 rounded-full font-label-md text-xs uppercase tracking-wider font-semibold ${
                  item.popular
                    ? 'bg-primary text-on-primary shadow-md hover:bg-primary/90'
                    : 'border border-outline-variant/50 text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {isCurrent ? 'Đang sử dụng' : `Chọn ${item.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
