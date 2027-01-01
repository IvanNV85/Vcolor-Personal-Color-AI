import { Modal } from '../../../components/ui';
import { WhyThisFits, ShadeSwatch } from '../../recommendation';
import { BuyButton } from '../../affiliate';

export function ProductDetailModal({ product, onClose }) {
  return (
    <Modal isOpen={Boolean(product)} onClose={onClose} maxWidth="max-w-2xl">
      {product && (
        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">
                {product.brand} · {product.categoryLabel}
              </span>
              <h2 className="font-headline-md text-2xl text-on-surface font-semibold mt-1">
                {product.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-60 rounded-2xl object-cover bg-surface-container"
            />
            <div className="flex flex-col gap-3">
              <div className="font-headline-md text-2xl text-primary font-bold">
                {product.priceLabel}
              </div>
              <ShadeSwatch hex={product.shadeHex} name={product.shadeName} />
              <WhyThisFits reason={product.reason} matchRate={product.matchRate} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant/20">
            <BuyButton
              productId={product.id}
              productName={product.name}
              url={product.shopeeUrl}
              platform="shopee"
              showCount
              className="flex-1"
            />
            <BuyButton
              productId={`${product.id}-tiktok`}
              productName={product.name}
              url={product.tiktokUrl}
              platform="tiktok"
              className="flex-1 bg-inverse-surface text-inverse-on-surface hover:bg-black"
            />
          </div>
        </div>
      )}
    </Modal>
  );
}
