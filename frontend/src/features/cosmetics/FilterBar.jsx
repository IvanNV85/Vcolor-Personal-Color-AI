import { Select } from '../../components/ui';

const CATEGORIES = [
  { id: 'all', label: 'Tất cả (Son trước)' },
  { id: 'son', label: 'Son Môi' },
  { id: 'ma', label: 'Phấn Má' },
  { id: 'mat', label: 'Phấn Mắt' },
  { id: 'nen', label: 'Phấn Nước / Nền' },
];

const PRICE_OPTIONS = [
  { value: 'all', label: 'Mọi mức giá' },
  { value: '100-300', label: '100k – 300k' },
  { value: '300-1000', label: '300k – 1tr' },
  { value: '1000+', label: 'Trên 1tr' },
];

export function FilterBar({
  brand,
  onBrandChange,
  priceRange,
  onPriceRangeChange,
  category,
  onCategoryChange,
  brands,
}) {
  const brandOptions = [
    { value: 'all', label: 'Tất cả' },
    ...brands.map((b) => ({ value: b, label: b })),
  ];

  return (
    <div className="relative z-20 w-full p-4 sm:p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Category pills */}
        <div className="flex items-center gap-2 overflow-x-auto scroll-x-snap pb-1">
          {CATEGORIES.map((cat) => (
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

        {/* Brand & Price custom dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Select
            value={brand}
            onChange={onBrandChange}
            options={brandOptions}
            prefix="Thương hiệu:"
            icon="storefront"
            ariaLabel="Lọc theo thương hiệu"
          />

          <Select
            value={priceRange}
            onChange={onPriceRangeChange}
            options={PRICE_OPTIONS}
            prefix="Giá:"
            icon="payments"
            ariaLabel="Lọc theo khoảng giá"
          />
        </div>
      </div>
    </div>
  );
}
