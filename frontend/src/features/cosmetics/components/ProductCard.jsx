import { motion } from 'framer-motion';
import { BuyButton } from '../../affiliate';
import { ShadeSwatch } from '../../recommendation';

export function ProductCard({ product, isSaved, onToggleSave, onSelect }) {
  return (
    <article
      onClick={() => onSelect?.(product)}
      className="taste-card cursor-pointer rounded-3xl bg-surface-container-lowest border border-outline-variant/30 overflow-hidden shadow-sm hover:shadow-lg flex flex-col justify-between"
    >
      <div>
        <div className="relative h-56 bg-surface-container overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="taste-photo-zoom w-full h-full object-cover"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface/90 backdrop-blur-sm font-label-sm text-[11px] font-bold text-primary shadow-xs">
            Khớp {product.matchRate}%
          </span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            aria-label={isSaved ? 'Bỏ lưu sản phẩm' : 'Lưu sản phẩm'}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave?.(product);
            }}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors ${
              isSaved
                ? 'bg-primary text-on-primary'
                : 'bg-surface/90 text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
            >
              bookmark
            </span>
          </motion.button>
        </div>

        <div className="p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label-sm text-[11px] text-outline uppercase tracking-widest">
              {product.brand} · {product.categoryLabel}
            </span>
            <span className="font-label-md text-sm font-bold text-primary">
              {product.priceLabel}
            </span>
          </div>

          <h3 className="font-headline-sm text-base font-semibold text-on-surface line-clamp-2">
            {product.name}
          </h3>

          <ShadeSwatch hex={product.shadeHex} name={product.shadeName} size="sm" />

          <p className="font-body-sm text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
            {product.reason}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2 flex items-center gap-2">
        <BuyButton
          productId={product.id}
          productName={product.name}
          url={product.shopeeUrl}
          platform="shopee"
          className="flex-1"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(product);
          }}
          className="px-3.5 py-2 rounded-full bg-surface-container text-on-surface font-label-sm text-xs font-semibold hover:bg-surface-container-high"
        >
          Chi tiết
        </button>
      </div>
    </article>
  );
}
