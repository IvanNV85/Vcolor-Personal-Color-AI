import { motion } from 'framer-motion';
import { Reveal } from '../../../components/ui';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, savedIds, onToggleSave, onSelectProduct }) {
  if (products.length === 0) {
    return (
      <div className="w-full p-12 rounded-3xl bg-surface-container-low border border-outline-variant/30 text-center">
        <span className="material-symbols-outlined text-4xl text-outline mb-2">search_off</span>
        <p className="font-headline-sm text-lg text-on-surface">
          Không tìm thấy sản phẩm phù hợp bộ lọc
        </p>
        <p className="font-body-sm text-sm text-on-surface-variant mt-1">
          Thử chọn khoảng giá khác hoặc đặt lại bộ lọc thương hiệu.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
      {products.map((product, idx) => (
        <motion.div
          key={product.id}
          layout
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <Reveal delay={Math.min(idx * 0.04, 0.2)} y={18}>
            <ProductCard
              product={product}
              isSaved={savedIds.includes(product.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelectProduct}
            />
          </Reveal>
        </motion.div>
      ))}
    </div>
  );
}
