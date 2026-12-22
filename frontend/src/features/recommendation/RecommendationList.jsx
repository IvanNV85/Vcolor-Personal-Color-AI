import { useMemo } from 'react';
import { COSMETICS_CATALOG } from '../cosmetics/cosmeticsData';
import { BuyButton } from '../affiliate';
import { ShadeSwatch } from './ShadeSwatch';
import { WhyThisFits } from './WhyThisFits';

export function RecommendationList({ seasonId = 'soft-autumn', limit = 3 }) {
  const items = useMemo(() => {
    const matched = COSMETICS_CATALOG.filter((p) => p.seasons.includes(seasonId));
    const list = matched.length > 0 ? matched : COSMETICS_CATALOG;
    // Prioritize lipsticks ('son') first
    return [...list]
      .sort((a, b) => {
        if (a.category === 'son' && b.category !== 'son') return -1;
        if (a.category !== 'son' && b.category === 'son') return 1;
        return b.matchRate - a.matchRate;
      })
      .slice(0, limit);
  }, [seasonId, limit]);

  return (
    <div className="w-full flex flex-col gap-4 text-left">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block">
            Gợi Ý Mỹ Phẩm Chuẩn Tone
          </span>
          <h3 className="font-headline-sm text-xl text-on-surface font-semibold">
            Top {items.length} Sản Phẩm Khớp Sắc Diện Nhất
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((product) => (
          <div
            key={product.id}
            className="taste-card rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-4 flex flex-col justify-between gap-3 shadow-sm"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-xl object-cover bg-surface-container shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-label-sm text-[10px] uppercase tracking-wider text-outline block">
                    {product.brand} · {product.categoryLabel}
                  </span>
                  <h4 className="font-headline-sm text-sm font-semibold text-on-surface line-clamp-2">
                    {product.name}
                  </h4>
                  <span className="font-label-md text-xs text-primary font-bold">
                    {product.priceLabel}
                  </span>
                </div>
              </div>

              <ShadeSwatch hex={product.shadeHex} name={product.shadeName} size="sm" />
              <WhyThisFits reason={product.reason} matchRate={product.matchRate} />
            </div>

            <BuyButton
              productId={product.id}
              productName={product.name}
              url={product.shopeeUrl}
              platform="shopee"
              className="w-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
