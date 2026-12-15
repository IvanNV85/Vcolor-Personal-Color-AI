export function FilterBar({
  brand,
  onBrandChange,
  priceRange,
  onPriceRangeChange,
  category,
  onCategoryChange,
  brands,
}) {
  const categories = [
    { id: 'all', label: 'Tất cả (Son trước)' },
    { id: 'son', label: 'Son Môi' },
    { id: 'ma', label: 'Phấn Má' },
    { id: 'mat', label: 'Phấn Mắt' },
    { id: 'nen', label: 'Phấn Nước / Nền' },
  ];

  const priceRanges = [
    { id: 'all', label: 'Mọi mức giá' },
    { id: '100-300', label: '100k – 300k' },
    { id: '300-1000', label: '300k – 1tr' },
    { id: '1000+', label: 'Trên 1tr' },
  ];

  return (
    <div className="w-full p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Category pills */}
        <div className="flex items-center gap-2 overflow-x-auto scroll-x-snap pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`px-4 py-2 rounded-full font-label-md text-xs whitespace-nowrap transition-all ${
                category === cat.id
                  ? 'bg-primary text-on-primary font-semibold shadow-xs'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Brand & Price selects */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={brand}
            onChange={(e) => onBrandChange(e.target.value)}
            aria-label="Lọc theo thương hiệu"
            className="px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-xs focus:outline-none focus:border-primary"
          >
            <option value="all">Thương hiệu: Tất cả</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={priceRange}
            onChange={(e) => onPriceRangeChange(e.target.value)}
            aria-label="Lọc theo khoảng giá"
            className="px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-xs focus:outline-none focus:border-primary"
          >
            {priceRanges.map((pr) => (
              <option key={pr.id} value={pr.id}>
                Giá: {pr.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
