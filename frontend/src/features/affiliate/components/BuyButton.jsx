import { useTrackClick } from '../hooks/useTrackClick';

const PLATFORM_META = {
  shopee: { label: 'Mua trên Shopee', icon: 'shopping_bag' },
  tiktok: { label: 'TikTok Shop', icon: 'storefront' },
  official: { label: 'Xem chính hãng', icon: 'open_in_new' },
};

export function BuyButton({
  productId,
  productName,
  platform = 'shopee',
  url,
  label,
  className = '',
  showCount = false,
  onTracked,
}) {
  const { trackClick, getClickCount } = useTrackClick();
  const meta = PLATFORM_META[platform] || PLATFORM_META.shopee;
  const targetUrl =
    url ||
    (platform === 'tiktok'
      ? `https://www.tiktok.com/search?q=${encodeURIComponent(productName || 'son moi')}`
      : `https://shopee.vn/search?keyword=${encodeURIComponent(productName || 'son moi')}`);

  const count = getClickCount(productId);

  const handleClick = (e) => {
    e.stopPropagation();
    trackClick({ productId, productName, platform, url: targetUrl });
    onTracked?.({ productId, productName, platform });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`taste-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label-md text-[12px] tracking-wider uppercase shadow-xs hover:bg-primary/90 transition-all ${className}`}
    >
      <span className="material-symbols-outlined text-[15px]">{meta.icon}</span>
      <span>{label || meta.label}</span>
      {showCount && count > 0 && (
        <span className="ml-1 px-1.5 py-0.5 rounded-full bg-on-primary/20 text-[10px]">
          {count}
        </span>
      )}
    </button>
  );
}
