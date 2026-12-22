import { Link } from 'react-router-dom';
import { BuyButton } from '../../affiliate';

export function SavedProducts({ products = [], onRemove }) {
  return (
    <section className="rounded-3xl bg-surface-container-lowest border border-outline-variant/30 p-6 shadow-sm flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-headline-sm text-xl text-on-surface font-semibold">
          Sản Phẩm Yêu Thích Đã Lưu
        </h2>
        <Link to="/cosmetics" className="font-label-sm text-xs text-primary font-semibold underline">
          Thêm sản phẩm
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="font-body-sm text-sm text-on-surface-variant py-4">
          Bạn chưa lưu mỹ phẩm nào. Nhấn biểu tượng bookmark ở Trợ lý Mỹ phẩm để lưu lại nhé!
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/20 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-label-md text-sm font-semibold text-on-surface truncate">
                    {product.name}
                  </p>
                  <p className="font-body-sm text-xs text-primary font-bold">
                    {product.priceLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <BuyButton
                  productId={product.id}
                  productName={product.name}
                  url={product.shopeeUrl}
                  label="Mua ngay"
                  className="px-3.5 py-1.5"
                />
                <button
                  type="button"
                  onClick={() => onRemove?.(product.id)}
                  aria-label="Xóa khỏi danh sách đã lưu"
                  className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-outline hover:text-error"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
